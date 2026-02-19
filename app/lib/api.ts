export type ApiError = {
	message: string;
	status: number;
	details?: unknown;
};

export const apiGet = async <T>(
	url: string,
	options?: RequestInit
): Promise<T> => {
	const response = await fetch(url, {
		...options,
		headers: {
			'Content-Type': 'application/json',
			...(options?.headers ?? {}),
		},
	});

	if (!response.ok) {
		let errorBody: unknown;

		try {
			errorBody = await response.json();
		} catch {
			errorBody = await response.text().catch(() => undefined);
		}

		const error: ApiError = {
			message: `Request failed: ${response.status}`,
			status: response.status,
			details: errorBody,
		};

		throw error;
	}

	return (await response.json()) as T;
};
