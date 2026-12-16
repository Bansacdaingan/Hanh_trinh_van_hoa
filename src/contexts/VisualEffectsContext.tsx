import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type VisualEffectsMode = 'cinematic' | 'balanced' | 'minimal';
export type VisualEffectsPreference = 'auto' | 'reduced';

interface VisualEffectsContextValue {
  mode: VisualEffectsMode;
  preference: VisualEffectsPreference;
  isReduced: boolean;
  isLowSpecDevice: boolean;
  systemPrefersReduced: boolean;
  toggleReducedEffects: () => void;
  setPreference: (pref: VisualEffectsPreference) => void;
}

const STORAGE_KEY = 'tqn_visual_effects';

function readStoredPreference(): VisualEffectsPreference {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw === 'reduced' ? 'reduced' : 'auto';
  } catch {
    return 'auto';
  }
}

function detectLowSpecDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : 8;
  const mem =
    typeof (navigator as { deviceMemory?: number }).deviceMemory === 'number'
      ? (navigator as { deviceMemory?: number }).deviceMemory!
      : 8;
  return cores <= 4 || mem <= 2;
}

const VisualEffectsContext = createContext<VisualEffectsContextValue>({
  mode: 'cinematic',
  preference: 'auto',
  isReduced: false,
  isLowSpecDevice: false,
  systemPrefersReduced: false,
  toggleReducedEffects: () => {},
  setPreference: () => {}
});

export const VisualEffectsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preference, setPreferenceState] = useState<VisualEffectsPreference>(() =>
    typeof window !== 'undefined' ? readStoredPreference() : 'auto'
  );
  const [systemPrefersReduced, setSystemPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isCoarsePointer, setIsCoarsePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(pointer: coarse)').matches;
  });

  const isLowSpecDevice = useMemo(() => detectLowSpecDevice(), []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const onMotionChange = (e: MediaQueryListEvent) => setSystemPrefersReduced(e.matches);
    const onPointerChange = (e: MediaQueryListEvent) => setIsCoarsePointer(e.matches);

    motionQuery.addEventListener('change', onMotionChange);
    pointerQuery.addEventListener('change', onPointerChange);
    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      pointerQuery.removeEventListener('change', onPointerChange);
    };
  }, []);

  const setPreference = useCallback((pref: VisualEffectsPreference) => {
    setPreferenceState(pref);
    try {
      window.localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // Ignore storage failures in private browsing
    }
  }, []);

  const toggleReducedEffects = useCallback(() => {
    setPreference(preference === 'reduced' ? 'auto' : 'reduced');
  }, [preference, setPreference]);

  const mode: VisualEffectsMode = useMemo(() => {
    if (preference === 'reduced' || systemPrefersReduced) return 'minimal';
    if (isLowSpecDevice || isCoarsePointer) return 'balanced';
    return 'cinematic';
  }, [preference, systemPrefersReduced, isLowSpecDevice, isCoarsePointer]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (mode === 'minimal') {
      root.classList.add('effects-minimal');
    } else {
      root.classList.remove('effects-minimal');
    }
  }, [mode]);

  const value = useMemo<VisualEffectsContextValue>(
    () => ({
      mode,
      preference,
      isReduced: mode === 'minimal',
      isLowSpecDevice,
      systemPrefersReduced,
      toggleReducedEffects,
      setPreference
    }),
    [mode, preference, isLowSpecDevice, systemPrefersReduced, toggleReducedEffects, setPreference]
  );

  return <VisualEffectsContext.Provider value={value}>{children}</VisualEffectsContext.Provider>;
};

export function useVisualEffects(): VisualEffectsContextValue {
  return useContext(VisualEffectsContext);
}
