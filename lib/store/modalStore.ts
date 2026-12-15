import { create } from 'zustand';

export type ModalName = 'sign-in' | 'sign-up' | 'log-out';

type ModalStore = {
  activeModal: ModalName | null;
  isLocked: boolean;
  openModal: (name: ModalName) => void;
  closeModal: () => void;
  setLocked: (isLocked: boolean) => void;
};

export const useModalStore = create<ModalStore>()(set => ({
  activeModal: null,
  isLocked: false,
  openModal: name =>
    set(state => (state.isLocked ? state : { activeModal: name })),
  closeModal: () =>
    set(state => (state.isLocked ? state : { activeModal: null })),
  setLocked: isLocked => set({ isLocked }),
}));
