import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string;
	className?: string;
}

export const Input: React.FC<InputProps> = ({
	label,
	error,
	className = '',
	...props
}) => {
	return (
		<div className="w-full">
			{label && (
				<label className="block text-sm font-medium text-neutral-200 mb-1">
					{label}
				</label>
			)}
			<input
				className={`w-full px-2 py-1 text-sm bg-neutral-800 border border-neutral-700 text-neutral-100 rounded focus:outline-none focus:ring-1 focus:ring-primary-600 focus:border-primary-600 ${className}`}
				{...props}
			/>
			{error && <p className="mt-1 text-sm text-red-500">{error}</p>}
		</div>
	);
};

export default Input;
