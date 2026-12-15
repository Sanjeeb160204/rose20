'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { QualityMode, RoomId, TeddyDialogue, TeddyPose } from '@/types';

interface HouseContextValue {
  currentRoom: RoomId;
  isAuthenticated: boolean;
  setAuthenticated: (value: boolean) => void;
  navigateToRoom: (room: RoomId, label?: string) => void;
  isTransitioning: boolean;
  transitionLabel: string;
  visitedRooms: string[];
  qualityMode: QualityMode;
  setQualityMode: (mode: QualityMode) => void;
  prefersReducedMotion: boolean;
  teddyPose: TeddyPose;
  setTeddyPose: (pose: TeddyPose) => void;
  teddyDialogue: TeddyDialogue | null;
  sayDialogue: (text: string, autoHideMs?: number) => void;
  dismissDialogue: () => void;
  /* Preserved room progress */
  rosesRead: string[];
  markRoseRead: (roseId: string) => void;
  candlesBlown: boolean;
  setCandlesBlown: (v: boolean) => void;
  cakeCut: boolean;
  setCakeCut: (v: boolean) => void;
}

const HouseContext = createContext<HouseContextValue | null>(null);

export function HouseProvider({
  children,
  initialAuthenticated,
}: {
  children: React.ReactNode;
  initialAuthenticated: boolean;
}) {
  const [isAuthenticated, setIsAuthenticatedState] = useState(initialAuthenticated);
  const isAuthenticatedRef = useRef(initialAuthenticated);
  const setIsAuthenticated = useCallback((value: boolean) => {
    isAuthenticatedRef.current = value;
    setIsAuthenticatedState(value);
  }, []);
  const [currentRoom, setCurrentRoom] = useState<RoomId>(
    initialAuthenticated ? 'foyer' : 'exterior'
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionLabel, setTransitionLabel] = useState('');
  const [visitedRooms, setVisitedRooms] = useState<string[]>(
    initialAuthenticated ? ['foyer'] : ['exterior']
  );

  const [qualityMode, setQualityModeState] = useState<QualityMode>('balanced');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [teddyPose, setTeddyPose] = useState<TeddyPose>(
    initialAuthenticated ? 'waving' : 'idle'
  );
  const [teddyDialogue, setTeddyDialogue] = useState<TeddyDialogue | null>(null);

  const [rosesRead, setRosesRead] = useState<string[]>([]);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [cakeCut, setCakeCut] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('moon_roses_quality');
    if (saved === 'high' || saved === 'balanced' || saved === 'lite') {
      setQualityModeState(saved);
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-quality', qualityMode);
  }, [qualityMode]);

  const setQualityMode = useCallback((mode: QualityMode) => {
    setQualityModeState(mode);
    window.localStorage.setItem('moon_roses_quality', mode);
  }, []);

  const sayDialogue = useCallback((text: string, autoHideMs?: number) => {
    const readabilityMs =
      autoHideMs ?? Math.min(5500, Math.max(3200, text.length * 65));
    setTeddyDialogue({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text,
      autoHideMs: readabilityMs,
    });
  }, []);

  const dismissDialogue = useCallback(() => {
    setTeddyDialogue(null);
  }, []);

  useEffect(() => {
    if (!teddyDialogue?.autoHideMs) return;
    const timer = window.setTimeout(() => {
      setTeddyDialogue((prev) =>
        prev?.id === teddyDialogue.id ? null : prev
      );
    }, teddyDialogue.autoHideMs);
    return () => window.clearTimeout(timer);
  }, [teddyDialogue]);

  const navigateToRoom = useCallback(
    (room: RoomId, label?: string) => {
      if (room === currentRoom || isTransitioning) return;
      if (room !== 'exterior' && !isAuthenticatedRef.current) return;

      setTransitionLabel(label || '');
      setIsTransitioning(true);

      const delay = prefersReducedMotion || qualityMode === 'lite' ? 180 : 520;
      window.setTimeout(() => {
        setCurrentRoom(room);
        setVisitedRooms((prev) => (prev.includes(room) ? prev : [...prev, room]));
        window.setTimeout(() => {
          setIsTransitioning(false);
        }, delay);
      }, delay);
    },
    [currentRoom, isTransitioning, prefersReducedMotion, qualityMode]
  );

  const markRoseRead = useCallback((roseId: string) => {
    setRosesRead((prev) => (prev.includes(roseId) ? prev : [...prev, roseId]));
  }, []);

  const value = useMemo<HouseContextValue>(
    () => ({
      currentRoom,
      isAuthenticated,
      setAuthenticated: setIsAuthenticated,
      navigateToRoom,
      isTransitioning,
      transitionLabel,
      visitedRooms,
      qualityMode,
      setQualityMode,
      prefersReducedMotion,
      teddyPose,
      setTeddyPose,
      teddyDialogue,
      sayDialogue,
      dismissDialogue,
      rosesRead,
      markRoseRead,
      candlesBlown,
      setCandlesBlown,
      cakeCut,
      setCakeCut,
    }),
    [
      currentRoom,
      isAuthenticated,
      setIsAuthenticated,
      navigateToRoom,
      isTransitioning,
      transitionLabel,
      visitedRooms,
      qualityMode,
      setQualityMode,
      prefersReducedMotion,
      teddyPose,
      teddyDialogue,
      sayDialogue,
      dismissDialogue,
      rosesRead,
      markRoseRead,
      candlesBlown,
      cakeCut,
    ]
  );

  return (
    <HouseContext.Provider value={value}>{children}</HouseContext.Provider>
  );
}

export function useHouse(): HouseContextValue {
  const ctx = useContext(HouseContext);
  if (!ctx) {
    throw new Error('useHouse must be used inside a HouseProvider');
  }
  return ctx;
}
