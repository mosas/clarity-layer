import { create } from 'zustand'

interface AudioState {
  playing: boolean
  rate: number
  setPlaying: (p: boolean) => void
  setRate: (r: number) => void
}

export const useAudioStore = create<AudioState>((set) => ({
  playing: false,
  rate: 1,
  setPlaying: (playing) => set({ playing }),
  setRate: (rate) => set({ rate }),
}))
