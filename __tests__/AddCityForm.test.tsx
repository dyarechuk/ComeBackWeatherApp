import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddCityForm } from '@/app/components/AddCityForm';
import { useAddCity } from '@/app/hooks/useAddCity';

jest.mock('@/app/hooks/useAddCity', () => ({
	useAddCity: jest.fn(),
}));

const mockedUseAddCity = useAddCity as unknown as jest.Mock;

describe('AddCityForm', () => {
	beforeEach(() => {
		jest.clearAllMocks();

		mockedUseAddCity.mockReturnValue({
			query: 'Kyiv',
			setQuery: jest.fn(),
			isSubmitting: false,
			errorMessage: null,
			submit: jest.fn(),
		});
	});

	it('renders input and button', () => {
		render(<AddCityForm />);

		expect(screen.getByPlaceholderText('Напр. Kyiv')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Додати' })).toBeInTheDocument();
	});

	it('calls setQuery on typing', async () => {
		const user = userEvent.setup();

		const setQuery = jest.fn();
		mockedUseAddCity.mockReturnValueOnce({
			query: '',
			setQuery,
			isSubmitting: false,
			errorMessage: null,
			submit: jest.fn(),
		});

		render(<AddCityForm />);

		const input = screen.getByPlaceholderText('Напр. Kyiv');
		await user.type(input, 'A');

		expect(setQuery).toHaveBeenCalled();
	});

	it('calls submit on form submit', async () => {
		const user = userEvent.setup();

		const submit = jest.fn().mockResolvedValue(undefined);
		mockedUseAddCity.mockReturnValueOnce({
			query: 'Kyiv',
			setQuery: jest.fn(),
			isSubmitting: false,
			errorMessage: null,
			submit,
		});

		render(<AddCityForm />);

		await user.click(screen.getByRole('button', { name: 'Додати' }));
		expect(submit).toHaveBeenCalledTimes(1);
	});

	it('does not render inline error text (errors are shown via toasts)', () => {
		mockedUseAddCity.mockReturnValueOnce({
			query: 'Kyiv',
			setQuery: jest.fn(),
			isSubmitting: false,
			errorMessage: 'Місто не знайдено',
			submit: jest.fn(),
		});

		render(<AddCityForm />);

		expect(screen.queryByText('Місто не знайдено')).not.toBeInTheDocument();
	});
});
