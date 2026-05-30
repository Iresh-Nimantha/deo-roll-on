import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface MobileAdjustSettings {
  bottleScale: number;
  bottleX: number;
  bottleY: number;
  capScale: number;
  capX: number;
  capY: number;
}

const DEFAULT_SETTINGS: MobileAdjustSettings = {
  bottleScale: 1.0,
  bottleX: 0,
  bottleY: 0,
  capScale: 0.8,
  capX: 0,
  capY: -32,
};

interface MobileAdjustContextType {
  settings: MobileAdjustSettings;
  updateSetting: <K extends keyof MobileAdjustSettings>(key: K, value: MobileAdjustSettings[K]) => void;
  resetToDefaults: () => void;
  isPanelOpen: boolean;
  setIsPanelOpen: (isOpen: boolean) => void;
}

const MobileAdjustContext = createContext<MobileAdjustContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'diaro_mobile_adjust_settings_v3';

export const MobileAdjustProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<MobileAdjustSettings>(DEFAULT_SETTINGS);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setSettings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load settings from localStorage', e);
    }
  }, []);

  const updateSetting = <K extends keyof MobileAdjustSettings>(key: K, value: MobileAdjustSettings[K]) => {
    setSettings((prev) => {
      const updated = { ...prev, [key]: value };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save settings to localStorage', e);
      }
      return updated;
    });
  };

  const resetToDefaults = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
    } catch (e) {
      console.error('Failed to reset settings in localStorage', e);
    }
  };

  return (
    <MobileAdjustContext.Provider value={{ settings, updateSetting, resetToDefaults, isPanelOpen, setIsPanelOpen }}>
      {children}
    </MobileAdjustContext.Provider>
  );
};

export const useMobileAdjust = () => {
  const context = useContext(MobileAdjustContext);
  if (!context) throw new Error('useMobileAdjust must be used within MobileAdjustProvider');
  return context;
};
