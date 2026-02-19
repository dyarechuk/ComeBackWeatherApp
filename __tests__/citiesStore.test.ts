import { useCitiesStore, type City } from '@/app/store/citiesStore';

const LS_KEY = 'weather:cities';

describe('citiesStore', () => {
	beforeEach(() => {
		localStorage.clear();
		useCitiesStore.setState({ cities: [], hydrated: false });
		jest.restoreAllMocks();
	});

	it('hydrate: sets hydrated=true when localStorage is empty', () => {
		useCitiesStore.getState().hydrate();

		const state = useCitiesStore.getState();
		expect(state.hydrated).toBe(true);
		expect(state.cities).toEqual([]);
	});

	it('hydrate: loads cities from localStorage', () => {
		const cities: City[] = [
			{ id: 'kyiv_ua_1', name: 'Kyiv', country: 'UA', lat: 50.45, lon: 30.52 },
		];

		localStorage.setItem(LS_KEY, JSON.stringify(cities));

		useCitiesStore.getState().hydrate();

		const state = useCitiesStore.getState();
		expect(state.hydrated).toBe(true);
		expect(state.cities).toEqual(cities);
	});

	it('hydrate: handles invalid JSON and still sets hydrated=true', () => {
		localStorage.setItem(LS_KEY, '{broken_json');

		useCitiesStore.getState().hydrate();

		const state = useCitiesStore.getState();
		expect(state.hydrated).toBe(true);
		expect(state.cities).toEqual([]);
	});

	it('addCity: adds new city and saves to localStorage', () => {
		const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

		const city: City = {
			id: 'vinnytsia_ua_1',
			name: 'Vinnytsia',
			country: 'UA',
			lat: 49.232,
			lon: 28.468,
		};

		useCitiesStore.getState().addCity(city);

		const state = useCitiesStore.getState();
		expect(state.cities[0]).toEqual(city);

		expect(setItemSpy).toHaveBeenCalledTimes(1);
		expect(setItemSpy).toHaveBeenCalledWith(
			LS_KEY,
			JSON.stringify(state.cities)
		);
	});

	it('addCity: does not add duplicates', () => {
		const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

		const city: City = {
			id: 'vinnytsia_ua_1',
			name: 'Vinnytsia',
			country: 'UA',
			lat: 49.232,
			lon: 28.468,
		};

		useCitiesStore.getState().addCity(city);
		useCitiesStore.getState().addCity(city);

		const state = useCitiesStore.getState();
		expect(state.cities).toHaveLength(1);

		expect(state.cities[0].id).toBe(city.id);

		expect(setItemSpy).toHaveBeenCalled();
	});

	it('removeCity: removes city and saves to localStorage', () => {
		const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

		const city1: City = {
			id: 'c1',
			name: 'Kyiv',
			country: 'UA',
			lat: 50.45,
			lon: 30.52,
		};

		const city2: City = {
			id: 'c2',
			name: 'Lviv',
			country: 'UA',
			lat: 49.84,
			lon: 24.03,
		};

		useCitiesStore.setState({ cities: [city1, city2], hydrated: true });

		useCitiesStore.getState().removeCity('c1');

		const state = useCitiesStore.getState();
		expect(state.cities).toEqual([city2]);
		expect(setItemSpy).toHaveBeenCalledWith(LS_KEY, JSON.stringify([city2]));
	});

	it('clear: clears cities and removes localStorage key', () => {
		const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');

		useCitiesStore.setState({
			cities: [{ id: 'c1', name: 'Kyiv', country: 'UA', lat: 1, lon: 2 }],
			hydrated: false,
		});

		useCitiesStore.getState().clear();

		const state = useCitiesStore.getState();
		expect(state.cities).toEqual([]);
		expect(state.hydrated).toBe(true);
		expect(removeItemSpy).toHaveBeenCalledWith(LS_KEY);
	});
});
