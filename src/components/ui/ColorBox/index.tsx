import { cn } from '@/utils';
import React, { FC } from 'react';

interface IColorBoxProps {
	label?: string;
	className?: string;
	colorValue?: string;
	onColorChange: (color: string) => void;
}

const ColorBox: FC<IColorBoxProps> = ({
	label,
	className,
	colorValue = '#000000',
	onColorChange,
}) => {
	const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const newColor = event.target.value;
		onColorChange(newColor);
	};

	return (
		<div className={cn('color-box flex flex-col gap-2', className)}>
			<div className="flex items-center justify-between">
				<span className="text-xs text-neutral-200 font-medium font-sans">
					{label}
				</span>
			</div>

			<div className="flex items-center gap-2 ">
				<div className="flex-1 px-2 h-8 bg-neutral-800  border border-neutral-600 rounded flex items-center">
					<span className="text-xs font-mono text-neutral-300 ">
						{colorValue?.toUpperCase()}
					</span>
				</div>
				<input
					type="color"
					className="w-10 h-8 rounded cursor-pointer bg-transparent"
					value={colorValue}
					onChange={handleColorChange}
					aria-label="Select color"
				/>
			</div>
		</div>
	);
};

export default ColorBox;
