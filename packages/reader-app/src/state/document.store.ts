import { create } from 'zustand'
import type { ReadingDocument } from '@clarity/core'

interface DocumentState {
  doc: ReadingDocument | null
  setDoc: (doc: ReadingDocument) => void
  currentBlockId: string | null
  setCurrentBlockId: (id: string | null) => void
}

export const useDocumentStore = create<DocumentState>((set) => ({
  doc: null,
  setDoc: (doc) => set({ doc, currentBlockId: doc.blocks[0]?.id ?? null }),
  currentBlockId: null,
  setCurrentBlockId: (id) => set({ currentBlockId: id }),
}))
