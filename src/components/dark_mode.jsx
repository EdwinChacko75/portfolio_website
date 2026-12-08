import React, { useState, useEffect } from 'react';
import { applyDarkMode, readSavedDarkMode, saveDarkMode } from '../theme';

const DarkModeToggle = () => {
  // Start from the saved preference, so the first render is already correct.
  const [isDarkMode, setIsDarkMode] = useState(readSavedDarkMode);

  useEffect(() => {
    applyDarkMode(isDarkMode);
    saveDarkMode(isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prevMode => !prevMode);
  };

  // A real button, so Enter and Space work as well as a click.
  return (
    <button
      type="button"
      className={`dark-mode-toggle ${isDarkMode ? '' : 'light-mode'}`}
      onClick={toggleDarkMode}
      aria-label="Dark mode"
      aria-pressed={isDarkMode}
    >
      <span className="icon moon" aria-hidden="true">🌙</span>
      <span className="icon sun" aria-hidden="true">☀️</span>
    </button>
  );
};

export default DarkModeToggle;
