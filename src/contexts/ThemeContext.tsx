import { createContext, useContext, useEffect } from 'react';
import { useLocalStorageState } from '@/hooks';

interface ThemeState {
  modeIsDark: boolean;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeState | null>(null);
ThemeContext.displayName = 'ThemeState';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Initial Values of Dark Mode Depends On System Settings
  // https://stackoverflow.com/questions/56393880/how-do-i-detect-dark-mode-using-javascript
  const [modeIsDark, setModeIsDark] = useLocalStorageState(
    'modeIsDark',
    window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  // Sync with External System (DOM-Tree)
  useEffect(() => {
    const htmlElement = document.documentElement;

    if (modeIsDark) {
      htmlElement.classList.remove('light-mode');
      htmlElement.classList.add('dark-mode');
    } else {
      htmlElement.classList.remove('dark-mode');
      htmlElement.classList.add('light-mode');
    }
  }, [modeIsDark]);

  function toggleMode() {
    setModeIsDark(!modeIsDark);
  }

  const theme = { modeIsDark, toggleMode };

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error('useTheme must be used within the ThemeProvider');
  }

  return theme;
}
