import { createContext, useContext, useState, type ReactNode } from 'react';
import { DEFAULT_SITE_DATA, type SiteData } from '../data/siteData';

const STORAGE_KEY = 'vertice_site_data_v1';

interface SiteDataContextValue {
  data: SiteData;
  updateData: (next: SiteData) => void;
  resetData: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function loadInitialData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    return {
      company: { ...DEFAULT_SITE_DATA.company, ...parsed.company },
      simulatorRates: {
        ...DEFAULT_SITE_DATA.simulatorRates,
        ...parsed.simulatorRates,
      },
      services: parsed.services?.length ? parsed.services : DEFAULT_SITE_DATA.services,
      projects: parsed.projects?.length ? parsed.projects : DEFAULT_SITE_DATA.projects,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(loadInitialData);

  const updateData = (next: SiteData) => {
    setData(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const resetData = () => {
    setData(DEFAULT_SITE_DATA);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <SiteDataContext.Provider value={{ data, updateData, resetData }}>
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    return {
      data: DEFAULT_SITE_DATA,
      updateData: () => {},
      resetData: () => {},
    };
  }
  return ctx;
}
