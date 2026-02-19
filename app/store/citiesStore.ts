import { create } from 'zustand';

export type City = {
	id: string;
	name: string;
	country: string;
	lat: number;
	lon: number;
};

const LS_KEY = 'weather:cities';

type CitiesState = {
	cities: City[];
	hydrated: boolean;
	hydrate: () => void;
	addCity: (city: City) => boolean;
	removeCity: (id: string) => void;
	clear: () => void;
};

function save(cities: City[]) {
	localStorage.setItem(LS_KEY, JSON.stringify(cities));
}

export const useCitiesStore = create<CitiesState>((set, get) => ({
	cities: [],
	hydrated: false,
	hydrate: () => {
		if (typeof window === 'undefined') return;

		const raw = localStorage.getItem(LS_KEY);

		if (!raw) {
			set({ hydrated: true });
			return;
		}

		try {
			const parsed = JSON.parse(raw) as City[];
			set({ cities: parsed, hydrated: true });
		} catch {
			set({ hydrated: true });
		}
	},
	addCity: (city) => {
		const { cities } = get();
		const exists = cities.some((c) => c.id === city.id);

		if (exists) return false;

		const next = [city, ...cities];
		set({ cities: next });
		save(next);
		return true;
	},
	removeCity: (id) => {
		const next = get().cities.filter((c) => c.id !== id);
		set({ cities: next });
		save(next);
	},
	clear: () => {
		set({ cities: [], hydrated: true });
		localStorage.removeItem(LS_KEY);
	},
}));
