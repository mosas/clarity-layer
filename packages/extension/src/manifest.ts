/**
 * MV3 manifest. We deliberately request only `activeTab`; broad host access
 * is opt-in via `optional_host_permissions`. The minimum-permissions story
 * is part of the product's privacy promise.
 */
export interface ManifestV3 {
  manifest_version: 3
  name: string
  version: string
  description: string
  permissions: string[]
  optional_host_permissions: string[]
  action: {
    default_title: string
    default_popup: string
    default_icon?: Record<string, string>
  }
  icons?: Record<string, string>
  background: { service_worker: string; type: 'module' }
  content_scripts: Array<{
    matches: string[]
    js: string[]
    run_at: 'document_idle'
  }>
  commands: Record<string, {
    suggested_key: { default: string }
    description: string
  }>
  options_page: string
  web_accessible_resources: Array<{ resources: string[]; matches: string[] }>
}

export function buildManifest(): ManifestV3 {
  return {
    manifest_version: 3,
    name: 'Clarity Layer',
    version: '0.1.0',
    description: 'A user-owned AI accessibility browser layer. First wedge: low-fatigue reading.',
    permissions: ['activeTab', 'scripting', 'storage', 'contextMenus'],
    optional_host_permissions: ['*://*/*'],
    action: {
      default_title: 'Open in Clarity Reader',
      default_popup: 'popup.html',
      default_icon: {
        '16': 'icons/icon-16.png',
        '32': 'icons/icon-32.png',
        '48': 'icons/icon-48.png',
      },
    },
    icons: {
      '16': 'icons/icon-16.png',
      '32': 'icons/icon-32.png',
      '48': 'icons/icon-48.png',
    },
    background: { service_worker: 'background.js', type: 'module' },
    content_scripts: [], // we inject programmatically on user action
    commands: {
      'open-reader': {
        suggested_key: { default: 'Alt+R' },
        description: 'Open the current article in Clarity Reader',
      },
    },
    options_page: 'options.html',
    web_accessible_resources: [],
  }
}
