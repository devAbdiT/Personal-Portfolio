import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface PowerModeContextType {
  powerSaving: boolean;
  togglePowerSaving: () => void;
}

const PowerModeContext = createContext<PowerModeContextType>({
  powerSaving: false,
  togglePowerSaving: () => {},
});

export function PowerModeProvider({ children }: { children: ReactNode }) {
  const [powerSaving, setPowerSaving] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) setPowerSaving(true);
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const togglePowerSaving = () => setPowerSaving(prev => !prev);

  return (
    <PowerModeContext.Provider value={{ powerSaving, togglePowerSaving }}>
      {children}
    </PowerModeContext.Provider>
  );
}

export const usePowerMode = () => useContext(PowerModeContext);
