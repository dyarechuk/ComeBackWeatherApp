import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CityCard } from '@/app/components/CityCard';
import type { City } from '@/app/store/citiesStore';
import { useCityCard } from '@/app/hooks/useCityCard';

jest.mock('next/link', () => {
	return ({ href, children }: any) => <a href={href}>{children}</a>;
});

jest.mock('@/app/hooks/useCityCard', () => ({
	useCityCard: jest.fn(),
}));

const mockedUseCityCard = useCityCard as unknown as jest.Mock;

describe('CityCard', () => {
	const city: City = {
		id: 'vinnytsia_ua_49.2320_28.4680',
		name: 'Vinnytsia',
		country: 'UA',
		lat: 49.232,
		lon: 28.468,
	};

	beforeEach(() => {
		jest.clearAllMocks();

		mockedUseCityCard.mockReturnValue({
			currentWeatherQuery: {
				data: {
					temp: 10,
					feels_like: 8,
					description: 'хмарно',
					icon: '01d',
					humidity: 50,
					wind_speed: 2,
				},
				isLoading: false,
				isError: false,
				isFetching: false,
			},
			refreshNow: jest.fn(),
			remove: jest.fn(),
		});
	});

	it('renders city name and weather', () => {
		render(<CityCard city={city} />);

		expect(screen.getByText('Vinnytsia, UA')).toBeInTheDocument();
		expect(screen.getByText('10°')).toBeInTheDocument();
		expect(screen.getByText(/Відчувається як 8°/)).toBeInTheDocument();
		expect(screen.getByText(/хмарно/)).toBeInTheDocument();

		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', `/city/${city.id}`);
	});

	it("calls refreshNow when clicking 'Оновити зараз'", async () => {
		const user = userEvent.setup();

		const refreshNow = jest.fn();
		mockedUseCityCard.mockReturnValueOnce({
			currentWeatherQuery: {
				data: {
					temp: 10,
					feels_like: 8,
					description: 'хмарно',
					icon: '01d',
					humidity: 50,
					wind_speed: 2,
				},
				isLoading: false,
				isError: false,
				isFetching: false,
			},
			refreshNow,
			remove: jest.fn(),
		});

		render(<CityCard city={city} />);

		await user.click(screen.getByRole('button', { name: 'Оновити зараз' }));
		expect(refreshNow).toHaveBeenCalledTimes(1);
	});

	it("calls remove when clicking 'Видалити'", async () => {
		const user = userEvent.setup();

		const remove = jest.fn();
		mockedUseCityCard.mockReturnValueOnce({
			currentWeatherQuery: {
				data: {
					temp: 10,
					feels_like: 8,
					description: 'хмарно',
					icon: '01d',
					humidity: 50,
					wind_speed: 2,
				},
				isLoading: false,
				isError: false,
				isFetching: false,
			},
			refreshNow: jest.fn(),
			remove,
		});

		render(<CityCard city={city} />);

		await user.click(screen.getByRole('button', { name: 'Видалити' }));
		expect(remove).toHaveBeenCalledTimes(1);
	});

	it('shows loading state', () => {
		mockedUseCityCard.mockReturnValueOnce({
			currentWeatherQuery: {
				data: undefined,
				isLoading: true,
				isError: false,
				isFetching: false,
			},
			refreshNow: jest.fn(),
			remove: jest.fn(),
		});

		render(<CityCard city={city} />);

		expect(screen.getByText('Завантаження…')).toBeInTheDocument();
	});

	it('shows error state', () => {
		mockedUseCityCard.mockReturnValueOnce({
			currentWeatherQuery: {
				data: undefined,
				isLoading: false,
				isError: true,
				isFetching: false,
			},
			refreshNow: jest.fn(),
			remove: jest.fn(),
		});

		render(<CityCard city={city} />);

		expect(screen.getByText('Помилка завантаження')).toBeInTheDocument();
	});
});
