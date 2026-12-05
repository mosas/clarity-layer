// Node can expose a broken localStorage unless --localstorage-file is set.
// jsdom then leaves window.localStorage undefined. Tests need a real Storage.
const storage = new Map<string, string>()

const localStorageShim: Storage = {
  get length() {
    return storage.size
  },
  clear() {
    storage.clear()
  },
  getItem(key: string) {
    return storage.has(key) ? storage.get(key)! : null
  },
  key(index: number) {
    return [...storage.keys()][index] ?? null
  },
  removeItem(key: string) {
    storage.delete(key)
  },
  setItem(key: string, value: string) {
    storage.set(String(key), String(value))
  },
}

function readableStorage(target: object): Storage | undefined {
  try {
    const value = Reflect.get(target, 'localStorage') as Storage | undefined
    if (value && typeof value.getItem === 'function' && typeof value.setItem === 'function') {
      value.getItem('__clarity_probe__')
      return value
    }
  } catch {
    return undefined
  }
  return undefined
}

if (typeof window !== 'undefined' && !readableStorage(window)) {
  Object.defineProperty(window, 'localStorage', {
    configurable: true,
    writable: true,
    value: localStorageShim,
  })
}

// jsdom does not implement Element.scrollIntoView. Reader tests that await
// can let a saved-position timer run and otherwise throw after assertions.
if (typeof Element !== 'undefined' && typeof Element.prototype.scrollIntoView !== 'function') {
  Element.prototype.scrollIntoView = function scrollIntoView() {}
}
