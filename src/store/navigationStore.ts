import { create } from 'zustand';

interface NavigationState {
	isLoading: boolean;
	startLoading: () => void;
	endLoading: () => void;
	activePageId: string | null;
	activePagePath: string | null;
	setActivePage: (id: string | null, path: string | null) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
	isLoading: false,
	startLoading: () => set({ isLoading: true }),
	endLoading: () => set({ isLoading: false }),
	activePageId: null,
	activePagePath: null,
	setActivePage: (id, path) => set({ activePageId: id, activePagePath: path }),
}));
