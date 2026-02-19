'use client';

import type { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
	variant?: 'default' | 'danger' | 'outline';
	loading?: boolean;
	loadingText?: string;
};

export const Button = ({
	className,
	variant = 'outline',
	loading = false,
	loadingText = 'Оновлюю…',
	disabled,
	children,
	...props
}: Props) => {
	const isDisabled = disabled || loading;

	return (
		<button
			{...props}
			disabled={isDisabled}
			className={clsx(
				'relative inline-flex items-center justify-center whitespace-nowrap rounded-xl px-3 py-2 text-sm transition disabled:opacity-60',
				variant === 'outline' && 'border hover:bg-gray-50',
				variant === 'default' && 'bg-black text-white hover:opacity-90',
				variant === 'danger' && 'border text-red-600 hover:bg-red-50',
				className
			)}
		>
			<span className={clsx(loading && 'opacity-0')}>{children}</span>

			{loading && (
				<span className="absolute inset-0 inline-flex items-center justify-center">
					{loadingText}
				</span>
			)}
		</button>
	);
};
