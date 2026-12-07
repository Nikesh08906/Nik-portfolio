/**
 * localStorage that never throws: private modes, blocked cookies and sandboxed frames
 * can make every access fail. Settings then simply aren't remembered.
 */
export const storage = {
  get(key: string): string | null {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // not remembered this time; nothing else to do
    }
  },
};
