import { create } from "zustand";

interface ModalState {
  isModalOpen: boolean;
  buttonsPosition: "top" | "bottom";
  showFixedButtons: boolean;  // Control visibility of FixedActionButtons
  showFixedButtonsMenu: boolean; // Control visibility of contact menu
  showChat: boolean; // Control visibility of chat window
  hideFixedButtonsInPage: boolean; // Track if we should hide buttons in current page (more generic)
  
  setModalOpen: (isOpen: boolean) => void;
  setButtonsPosition: (position: "top" | "bottom") => void;
  setShowFixedButtons: (show: boolean) => void;
  setShowFixedButtonsMenu: (show: boolean) => void;
  setShowChat: (show: boolean) => void; // New setter for chat state
  setHideFixedButtonsInPage: (hide: boolean) => void;
  openContactMenu: () => void; // Convenience method to open contact menu
  toggleChat: () => void; // Toggle chat visibility
}

// Create a store to track modal state and button position across components
const useModalStore = create<ModalState>((set, get) => ({
  isModalOpen: false,
  buttonsPosition: "bottom", // Default position is bottom
  showFixedButtons: true,    // Default to show fixed buttons
  showFixedButtonsMenu: false, // Default to hide contact menu
  showChat: false, // Default to hide chat window
  hideFixedButtonsInPage: false, // Default not to hide in any page
  
  // Regular setters
  setModalOpen: (isOpen) =>
    set({ isModalOpen: isOpen }),
  setButtonsPosition: (position) => 
    set({ buttonsPosition: position }),
  setShowFixedButtons: (show) => 
    set({ showFixedButtons: show }),
  setShowFixedButtonsMenu: (show) => 
    set({ showFixedButtonsMenu: show }),
  setShowChat: (show) => 
    set({ showChat: show }),
  setHideFixedButtonsInPage: (hide) => 
    set({ hideFixedButtonsInPage: hide }),
  
  // Convenience method to directly open contact menu
  openContactMenu: () => {
    set({ showFixedButtonsMenu: true });
  },
  
  // Toggle chat visibility
  toggleChat: () => {
    set({ showChat: !get().showChat });
  }
}));

export default useModalStore;
