import { create } from "zustand";

interface ModalState {
  isAnyModalOpen: boolean;
  setModalOpen: (isOpen: boolean) => void;
}

const useModalStore = create<ModalState>((set) => ({
  isAnyModalOpen: false,
  setModalOpen: (isOpen: boolean) => set({ isAnyModalOpen: isOpen }),
}));

export default useModalStore;
