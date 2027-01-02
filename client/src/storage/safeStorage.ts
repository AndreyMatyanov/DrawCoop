// if a write fails before a first read of key, memory will not know about pre-existing values in localStorage
type StorageKeyListener = (newValue: string | null) => void;

const memoryStorage = new Map<string, string>();
const listenersByKey = new Map<string, Set<StorageKeyListener>>();

let isWindowListenerAttached = false;
// After the first failure, localStorage is bypassed until page reload to prevent overwriting memory with stale data
let useMemoryOnly = false;

function switchToMemoryMode(): void {
    useMemoryOnly = true;
}

// Returns: string if found, null if key does not exist, undefined if storage access failer
function readLocalStorage(key: string): string | null | undefined {
    try {
        return window.localStorage.getItem(key);
    } catch {
        switchToMemoryMode();
        return undefined;
    }
}

function writeLocalStorage(key: string, value: string): void {
    try {
        window.localStorage.setItem(key, value);
    } catch {
        switchToMemoryMode();
    }
}

function deleteLocalStorage(key: string): void {
    try {
        window.localStorage.removeItem(key);
    } catch {
        switchToMemoryMode();
    }
}

function syncMemoryValue(key: string, newValue: string | null): void {
    if (newValue === null) {
        memoryStorage.delete(key);
    } else {
        memoryStorage.set(key, newValue);
    }
}

function notifyKeyListeners(key: string, newValue: string | null): void {
    const keyListeners = listenersByKey.get(key);
    if (!keyListeners) {
        return;
    }
    keyListeners.forEach((listener) => listener(newValue));
}

function handleStorageClear(): void {
    memoryStorage.clear();
    listenersByKey.forEach((keyListeners) => {
        keyListeners.forEach((listener) => listener(null));
    });
}

function handleWindowStorage(event: StorageEvent): void {
    if (event.storageArea !== window.localStorage || useMemoryOnly) {
        return;
    }
    if (event.key === null) {
        handleStorageClear();
        return;
    }
    syncMemoryValue(event.key, event.newValue);
    notifyKeyListeners(event.key, event.newValue);
}

function ensureWindowListener(): void {
    if (isWindowListenerAttached) {
        return;
    }
    window.addEventListener('storage', handleWindowStorage);
    isWindowListenerAttached = true;
}

function cleanupWindowListenerIfIdle(): void {
    if (!isWindowListenerAttached || listenersByKey.size > 0) {
        return;
    }
    window.removeEventListener('storage', handleWindowStorage);
    isWindowListenerAttached = false;
}

function addKeyListener(key: string, listener: StorageKeyListener): void {
    let keyListeners = listenersByKey.get(key);
    if (!keyListeners) {
        keyListeners = new Set();
        listenersByKey.set(key, keyListeners);
    }
    keyListeners.add(listener);
}

function deleteKeyListener(key: string, listener: StorageKeyListener): void {
    const keyListeners = listenersByKey.get(key);
    if (!keyListeners) {
        return;
    }
    keyListeners.delete(listener);
    if (keyListeners.size === 0) {
        listenersByKey.delete(key);
    }
}

export function getItem(key: string): string | null {
    if (useMemoryOnly) {
        return memoryStorage.get(key) ?? null;
    }
    const stored = readLocalStorage(key);
    if (stored === undefined) {
        return memoryStorage.get(key) ?? null;
    }
    syncMemoryValue(key, stored);
    return stored;
}

export function setItem(key: string, value: string): void {
    memoryStorage.set(key, value);
    if (!useMemoryOnly) {
        writeLocalStorage(key, value);
    }
}

export function deleteItem(key: string): void {
    memoryStorage.delete(key);
    if (!useMemoryOnly) {
        deleteLocalStorage(key);
    }
}

// Notifies only about changes from other tabs; in the current tab, state is updated by
export function subscribeKey(
    key: string,
    listener: StorageKeyListener,
): () => void {
    addKeyListener(key, listener);
    ensureWindowListener();

    return () => {
        deleteKeyListener(key, listener);
        cleanupWindowListenerIfIdle();
    };
}
