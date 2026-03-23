import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { type Language } from './i18n';
import { type NavStep } from './hospitalData';

export type AppScreen = 'home' | 'directory' | 'map' | 'navigation' | 'arrived';

interface NavigationState {
  screen: AppScreen;
  setScreen: (s: AppScreen) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  currentLocation: string;
  setCurrentLocation: (l: string) => void;
  destination: string;
  setDestination: (d: string) => void;
  path: string[];
  setPath: (p: string[]) => void;
  totalDistance: number;
  setTotalDistance: (d: number) => void;
  steps: NavStep[];
  setSteps: (s: NavStep[]) => void;
  currentStep: number;
  setCurrentStep: (s: number) => void;
}

const NavigationContext = createContext<NavigationState | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [currentLocation, setCurrentLocation] = useState('main-entrance');
  const [destination, setDestination] = useState('');
  const [path, setPath] = useState<string[]>([]);
  const [totalDistance, setTotalDistance] = useState(0);
  const [steps, setSteps] = useState<NavStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <NavigationContext.Provider value={{
      screen, setScreen, language, setLanguage,
      currentLocation, setCurrentLocation,
      destination, setDestination,
      path, setPath, totalDistance, setTotalDistance,
      steps, setSteps, currentStep, setCurrentStep,
    }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNav() {
  const ctx = useContext(NavigationContext);
  if (!ctx) throw new Error('useNav must be inside NavigationProvider');
  return ctx;
}
