"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type HeroHeaderPhase = "video" | "slider";

type HeaderToneContextValue = {
  phase: HeroHeaderPhase | null;
  setPhase: (phase: HeroHeaderPhase | null) => void;
};

const HeaderToneContext = createContext<HeaderToneContextValue | null>(null);

export function HeaderToneProvider({ children }: { children: ReactNode }) {
  const [phase, setPhaseState] = useState<HeroHeaderPhase | null>(null);
  const setPhase = useCallback((next: HeroHeaderPhase | null) => {
    setPhaseState(next);
  }, []);
  const value = useMemo(
    () => ({ phase, setPhase }),
    [phase, setPhase],
  );
  return (
    <HeaderToneContext.Provider value={value}>
      {children}
    </HeaderToneContext.Provider>
  );
}

export function useHeaderTonePhase(): HeroHeaderPhase | null {
  return useContext(HeaderToneContext)?.phase ?? null;
}

export function useSetHeaderTonePhase():
  | ((phase: HeroHeaderPhase | null) => void)
  | null {
  return useContext(HeaderToneContext)?.setPhase ?? null;
}