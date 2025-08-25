import { create } from "zustand";

type GameMode = "classic" | "speed" | "custom" | "numbers" | null;

interface GameState {
  mode: GameMode;
  setMode: (mode: GameMode) => void;
}

export const useGameStore = create<GameState>((set) => ({
  mode: null,
  setMode: (mode) => set({ mode }),
}));
