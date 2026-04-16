import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { VoiceFingerprint } from "@/types/fingerprint";
import type { ScoreResult } from "@/types/score";

interface AppState {
  fingerprints: VoiceFingerprint[];
  scoreHistory: ScoreResult[];
  selectedFingerprintId: string | null;
  
  // Actions
  addFingerprint: (fingerprint: VoiceFingerprint) => void;
  deleteFingerprint: (id: string) => void;
  selectFingerprint: (id: string | null) => void;
  addScoreResult: (result: ScoreResult) => void;
  clearHistory: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      fingerprints: [],
      scoreHistory: [],
      selectedFingerprintId: null,

      addFingerprint: (fingerprint) => 
        set((state) => ({ 
          fingerprints: [fingerprint, ...state.fingerprints].slice(0, 5) 
        })),

      deleteFingerprint: (id) =>
        set((state) => ({
          fingerprints: state.fingerprints.filter((f) => f.id !== id),
          selectedFingerprintId: state.selectedFingerprintId === id ? null : state.selectedFingerprintId,
        })),

      selectFingerprint: (id) => set({ selectedFingerprintId: id }),

      addScoreResult: (result) =>
        set((state) => ({ 
          scoreHistory: [result, ...state.scoreHistory].slice(0, 50) 
        })),

      clearHistory: () => set({ scoreHistory: [] }),
    }),
    {
      name: "voicecheck-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
