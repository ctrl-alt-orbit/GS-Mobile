import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppSettings } from '../types';
import { getSettings, saveSettings } from '../storage';

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (s: Partial<AppSettings>) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType>({} as SettingsContextType);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>({
    darkMode: true,
    unit: 'metric',
    defaultCity: 'São Paulo',
  });

  useEffect(() => {
    getSettings().then(setSettings);
  }, []);

  async function updateSettings(s: Partial<AppSettings>) {
    const updated = { ...settings, ...s };
    setSettings(updated);
    await saveSettings(s);
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);
