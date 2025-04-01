import { create } from "zustand";

interface ModalState {
  isModalOpen: boolean;
  buttonsPosition: "top" | "bottom";
  setModalOpen: (isOpen: boolean) => void;
  setButtonsPosition: (position: "top" | "bottom") => void;
}

// Create a store to track modal state and button position across components
const useModalStore = create<ModalState>((set, get) => ({
  isModalOpen: false,
  buttonsPosition: "bottom", // Default position is bottom

  // Regular setters
  setModalOpen: (isOpen) =>
    set({ isModalOpen: isOpen, buttonsPosition: get().buttonsPosition }),
  setButtonsPosition: (position) => set({ buttonsPosition: position }),
}));

export default useModalStore;
