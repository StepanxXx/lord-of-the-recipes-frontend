import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RecipeDraft } from '@/types/recipe';

type RecipeDraftState = {
  drafts: Record<string, RecipeDraft | undefined>;
  saveRecipeDraft: (userId: string, draft: RecipeDraft) => void;
  removeRecipeDraft: (userId: string) => void;
};

export const useRecipeDraftStore = create<RecipeDraftState>()(
  persist(
    set => ({
      drafts: {},
      saveRecipeDraft: (userId, draft) =>
        set(state => ({ drafts: { ...state.drafts, [userId]: draft } })),
      removeRecipeDraft: userId =>
        set(state => ({ drafts: { ...state.drafts, [userId]: undefined } })),
    }),
    { name: 'recipe-drafts', version: 1 }
  )
);
