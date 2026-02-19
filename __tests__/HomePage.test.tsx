import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';

jest.mock('@/app/components/AddCityForm', () => ({
	AddCityForm: () => <div data-testid="add-city-form" />,
}));

jest.mock('@/app/components/CityCard', () => ({
	CityCard: ({ city }: any) => <div data-testid="city-card">{city.name}</div>,
}));

const mockUseHomePage = jest.fn();

jest.mock('@/app/hooks/useHomePage', () => ({
	useHomePage: () => mockUseHomePage(),
}));

describe('HomePage', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	it('shows loading state when not hydrated', () => {
		mockUseHomePage.mockReturnValue({
			cities: [],
			hydrated: false,
			hasCities: false,
		});

		render(<HomePage />);

		expect(screen.getByText('Завантаження…')).toBeInTheDocument();
		expect(screen.getByTestId('add-city-form')).toBeInTheDocument();
	});

	it('renders city cards when hydrated and has cities', () => {
		mockUseHomePage.mockReturnValue({
			cities: [
				{ id: '1', name: 'Kyiv', country: 'UA', lat: 1, lon: 2 },
				{ id: '2', name: 'Lviv', country: 'UA', lat: 3, lon: 4 },
			],
			hydrated: true,
			hasCities: true,
		});

		render(<HomePage />);

		expect(screen.getAllByTestId('city-card')).toHaveLength(2);
		expect(screen.getByText('Kyiv')).toBeInTheDocument();
		expect(screen.getByText('Lviv')).toBeInTheDocument();
	});

	it('shows empty state when hydrated but no cities', () => {
		mockUseHomePage.mockReturnValue({
			cities: [],
			hydrated: true,
			hasCities: false,
		});

		render(<HomePage />);

		expect(
			screen.getByText('Додай перше місто, щоб побачити погоду.')
		).toBeInTheDocument();
	});
});
