import { create } from 'zustand';

interface ActiveMenuState {
  activeMenuType: string | null;
  setActiveMenu: (menuType: string) => void;
  clearActiveMenu: () => void;
}

const useActiveMenuStore = create<ActiveMenuState>((set) => ({
  activeMenuType: null,
  setActiveMenu: (menuType) => set({ activeMenuType: menuType }),
  clearActiveMenu: () => set({ activeMenuType: null }),
}));

export default useActiveMenuStore;
