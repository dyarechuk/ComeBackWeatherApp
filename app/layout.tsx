import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';
import { HydrateCities } from './HydrateCities';
import { ToastContainer } from 'react-toastify';

export const metadata: Metadata = {
	title: 'Weather Cities',
	description: 'SPA to track weather in selected cities',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="uk" suppressHydrationWarning>
			<body suppressHydrationWarning>
				<Providers>
					<HydrateCities />
					{children}

					<ToastContainer
						position="top-right"
						autoClose={2500}
						closeOnClick
						pauseOnHover
						draggable
						newestOnTop
					/>
				</Providers>
			</body>
		</html>
	);
}
