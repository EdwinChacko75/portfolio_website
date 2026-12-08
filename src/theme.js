// Theme preference: read, save and apply. Storage access is guarded because some
// browsers throw on any localStorage use when the visitor blocks site data, and an
// uncaught error here would stop the whole app from rendering.
//
// Naming note: the `dark-mode` class on <html> selects the LIGHT palette (dark is
// the default with no class). public/index.html applies the same rule before paint.

const STORAGE_KEY = 'darkMode';

/** Saved preference, or dark when nothing usable is saved. */
export function readSavedDarkMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? true : Boolean(JSON.parse(saved));
  } catch (error) {
    return true;
  }
}

export function saveDarkMode(isDarkMode) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(isDarkMode));
  } catch (error) {
    // Storage is unavailable: the choice still applies for this visit.
  }
}

export function applyDarkMode(isDarkMode) {
  document.documentElement.classList.toggle('dark-mode', !isDarkMode);
}
