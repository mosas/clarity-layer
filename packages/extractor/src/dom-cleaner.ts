const NOISE_SELECTORS = [
  'script', 'style', 'noscript', 'iframe', 'svg',
  'header', 'footer', 'nav', 'aside',
  '[role="navigation"]', '[role="banner"]', '[role="complementary"]',
  '[class*="ad-"]', '[class*="ads-"]', '[id*="ad-"]',
  '[class*="cookie"]', '[class*="newsletter"]',
  '[class*="related"]', '[class*="recommend"]',
  '[class*="comment"]', '[class*="share"]', '[class*="social"]',
]

/**
 * Return a *clone* of the document with obvious chrome / noise removed before
 * Readability runs. We never mutate the live DOM.
 */
export function cleanForExtraction(doc: Document): Document {
  const cloned = doc.cloneNode(true) as Document
  for (const sel of NOISE_SELECTORS) {
    cloned.querySelectorAll(sel).forEach(n => n.remove())
  }
  return cloned
}
