import { create } from 'zustand';
import { periodicTableData, ElementData } from './periodic-data';
import confetti from 'canvas-confetti';

interface GameState {
  userName: string;
  setUserName: (name: string) => void;
  
  xp: number;
  level: number;
  addXp: (amount: number) => void;
  
  placedElements: number[]; // Array of atomic numbers
  placeElement: (atomicNumber: number) => boolean;
  
  currentElementToPlace: ElementData | null;
  selectNextElement: () => void;
  
  gameMode: 'placement' | 'quiz';
  setGameMode: (mode: 'placement' | 'quiz') => void;
  
  viewMode: 'standard' | 'radius' | 'electronegativity';
  setViewMode: (mode: 'standard' | 'radius' | 'electronegativity') => void;
  
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  userName: '',
  setUserName: (name) => set({ userName: name }),
  
  xp: 0,
  level: 1,
  addXp: (amount) => {
    const { xp, level } = get();
    const newXp = xp + amount;
    const newLevel = Math.floor(newXp / 100) + 1;
    
    if (newLevel > level) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#0ea5e9', '#f59e0b']
      });
    }
    
    set({ xp: newXp, level: newLevel });
  },
  
  placedElements: [],
  placeElement: (atomicNumber) => {
    const { currentElementToPlace, placedElements, addXp, selectNextElement } = get();
    
    if (currentElementToPlace?.number === atomicNumber) {
      set({ placedElements: [...placedElements, atomicNumber] });
      addXp(20);
      
      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.5, x: 0.5 },
        scalar: 0.7,
        shapes: ['circle']
      });

      selectNextElement();
      return true;
    }
    return false;
  },
  
  currentElementToPlace: null,
  selectNextElement: () => {
    const { placedElements } = get();
    const unplaced = periodicTableData.filter(e => !placedElements.includes(e.number));
    
    if (unplaced.length > 0) {
      // Pick a random unplaced element
      const next = unplaced[Math.floor(Math.random() * unplaced.length)];
      set({ currentElementToPlace: next });
    } else {
      set({ currentElementToPlace: null });
    }
  },
  
  gameMode: 'placement',
  setGameMode: (mode) => set({ gameMode: mode }),
  
  viewMode: 'standard',
  setViewMode: (mode) => set({ viewMode: mode }),
  
  resetGame: () => {
    // Initial random element
    const initial = periodicTableData[Math.floor(Math.random() * periodicTableData.length)];
    set({ 
      xp: 0, 
      level: 1, 
      placedElements: [], 
      currentElementToPlace: initial,
      viewMode: 'standard'
    });
  }
}));
