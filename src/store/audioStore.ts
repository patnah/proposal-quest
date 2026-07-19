import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AudioState {
  muted: boolean
  toggleMuted: () => void
  setMuted: (muted: boolean) => void
}

export const useAudioStore = create<AudioState>()(
  persist(
    (set) => ({
      muted: false,
      toggleMuted: () => set((s) => ({ muted: !s.muted })),
      setMuted: (muted) => set({ muted }),
    }),
    { name: 'dragon-quest-muted' },
  ),
)
