#!/usr/bin/env tsx
/**
 * Build a complete Load-unpacked extension into packages/extension/dist:
 *   1. @clarity/reader-app → packages/reader-app/dist
 *   2. @clarity/extension (background / content / popup / options)
 *   3. Copy reader into packages/extension/dist/reader (+ bootstrap for docKey)
 *   4. Write manifest.json at dist root
 *   5. Copy minimal icons
 */
import { execSync } from 'node:child_process'
import {
  cpSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync,
} from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const extDist = resolve(repoRoot, 'packages/extension/dist')
const readerDist = resolve(repoRoot, 'packages/reader-app/dist')
const readerOut = resolve(extDist, 'reader')

function run(cmd: string) {
  execSync(cmd, { stdio: 'inherit', cwd: repoRoot, env: process.env })
}

if (existsSync(extDist)) rmSync(extDist, { recursive: true, force: true })
mkdirSync(extDist, { recursive: true })

console.log('→ Building @clarity/reader-app')
run('pnpm --filter @clarity/reader-app build')

console.log('→ Building @clarity/extension')
run('pnpm --filter @clarity/extension build')

// Vite emptied extDist; copy reader after the extension build.
console.log('→ Bundling reader into extension/dist/reader')
mkdirSync(readerOut, { recursive: true })
cpSync(readerDist, readerOut, { recursive: true })

// Extension-owned bootstrap: reads chrome.storage.session and posts the
// ReadingDocument to the reader app (reader-app must not call chrome.*).
const bootstrap = `/**
 * Extension-owned reader bootstrap.
 * Loads ReadingDocument from chrome.storage.session by docKey and hands it
 * to @clarity/reader-app via window.postMessage — keeping chrome.* out of
 * the reader package (see AGENTS.md / docs/21-module-boundaries.md).
 */
(function () {
  function reply(payload) {
    window.postMessage(payload, '*');
  }

  async function loadDoc(docKey) {
    if (!docKey) {
      reply({
        type: 'CLARITY_DOCUMENT_ERROR',
        message: '缺少文章标识，请从原网页重新打开阅读器。',
      });
      return;
    }
    try {
      const data = await chrome.storage.session.get(docKey);
      const doc = data[docKey];
      if (!doc) {
        reply({
          type: 'CLARITY_DOCUMENT_ERROR',
          message: '找不到文章内容，可能已过期。请回到原网页再点一次「打开阅读器」。',
        });
        return;
      }
      reply({ type: 'CLARITY_DOCUMENT', doc: doc });
      try { await chrome.storage.session.remove(docKey); } catch (_) { /* ignore */ }
    } catch (err) {
      reply({
        type: 'CLARITY_DOCUMENT_ERROR',
        message: '加载文章失败，请重试。',
      });
    }
  }

  window.addEventListener('message', function (event) {
    if (event.source !== window) return;
    if (!event.data || event.data.type !== 'CLARITY_REQUEST_DOCUMENT') return;
    loadDoc(event.data.docKey);
  });
})();
`
writeFileSync(resolve(readerOut, 'bootstrap.js'), bootstrap, 'utf8')

const readerHtmlPath = resolve(readerOut, 'index.html')
if (!existsSync(readerHtmlPath)) {
  throw new Error(`Reader build missing index.html at ${readerHtmlPath}`)
}
let readerHtml = readFileSync(readerHtmlPath, 'utf8')
if (!readerHtml.includes('bootstrap.js')) {
  readerHtml = readerHtml.replace(
    /<head>/i,
    '<head>\n    <script src="./bootstrap.js"></script>',
  )
  writeFileSync(readerHtmlPath, readerHtml, 'utf8')
}

console.log('→ Writing manifest.json')
run('pnpm exec tsx scripts/gen-manifest.ts')

const iconSrc = resolve(repoRoot, 'packages/extension/src/icons')
const iconDst = resolve(extDist, 'icons')
mkdirSync(iconDst, { recursive: true })
cpSync(iconSrc, iconDst, { recursive: true })

console.log('Extension ready for Load unpacked:', extDist)
