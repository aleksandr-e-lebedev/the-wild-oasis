import { createContext, useContext, useState } from 'react';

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
  const [modeIsDark, setModeIsDark] = useState(false);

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
