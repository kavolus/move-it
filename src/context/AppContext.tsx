import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LiveReport, SavedStreet } from "../types";
import {
  liveReports as seedReports,
  savedStreets as seedSaved,
} from "../data/mockData";

const STORAGE_KEYS = {
  LIVE_REPORTS: "@moveit/live_reports",
  SAVED_STREETS: "@moveit/saved_streets",
};

interface AppContextValue {
  liveReports: LiveReport[];
  addReport: (report: LiveReport) => void;
  savedStreets: SavedStreet[];
  saveStreet: (saved: SavedStreet) => void;
  unsaveStreet: (streetSegmentId: string) => void;
  isSaved: (streetSegmentId: string) => boolean;
  hydrated: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [liveReports, setLiveReports] = useState<LiveReport[]>(seedReports);
  const [savedStreets, setSavedStreets] = useState<SavedStreet[]>(seedSaved);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate state from AsyncStorage on mount
  useEffect(() => {
    async function hydrate() {
      try {
        const [reportsJson, savedJson] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.LIVE_REPORTS),
          AsyncStorage.getItem(STORAGE_KEYS.SAVED_STREETS),
        ]);
        if (reportsJson) setLiveReports(JSON.parse(reportsJson));
        if (savedJson) setSavedStreets(JSON.parse(savedJson));
      } catch {
        // Keep seed data on storage error
      } finally {
        setHydrated(true);
      }
    }
    hydrate();
  }, []);

  // Persist live reports whenever they change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEYS.LIVE_REPORTS,
      JSON.stringify(liveReports)
    ).catch(() => {});
  }, [liveReports, hydrated]);

  // Persist saved streets whenever they change (after hydration)
  useEffect(() => {
    if (!hydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEYS.SAVED_STREETS,
      JSON.stringify(savedStreets)
    ).catch(() => {});
  }, [savedStreets, hydrated]);

  function addReport(report: LiveReport) {
    setLiveReports((prev) => [report, ...prev]);
  }

  function saveStreet(saved: SavedStreet) {
    setSavedStreets((prev) => {
      if (prev.some((s) => s.streetSegmentId === saved.streetSegmentId)) {
        return prev;
      }
      return [saved, ...prev];
    });
  }

  function unsaveStreet(streetSegmentId: string) {
    setSavedStreets((prev) =>
      prev.filter((s) => s.streetSegmentId !== streetSegmentId)
    );
  }

  function isSaved(streetSegmentId: string): boolean {
    return savedStreets.some((s) => s.streetSegmentId === streetSegmentId);
  }

  return (
    <AppContext.Provider
      value={{
        liveReports,
        addReport,
        savedStreets,
        saveStreet,
        unsaveStreet,
        isSaved,
        hydrated,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
}
