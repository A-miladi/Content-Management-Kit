import React from 'react';

interface SliderProps {
	min: number;
	max: number;
	step: number;
	value: number;
	onChange: (value: number) => void;
	label?: string;
	valueDisplay?: string;
	className?: string;
}

/**
 * Reusable Slider component for range inputs
 * Uses custom CSS defined in globals.css
 */
const Slider: React.FC<SliderProps> = ({
	min,
	max,
	step,
	value,
	onChange,
	label,
	valueDisplay,
	className = '',
}) => {
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		onChange(Number(e.target.value));
	};

	return (
		<div className={`w-full  ${className}`}>
			{/* Label and value display */}
			{(label || valueDisplay) && (
				<div className="flex justify-between items-center mb-2">
					{label && (
						<label className="text-xs text-neutral-300 font-medium font-sans">
							{label}
						</label>
					)}
					{valueDisplay && (
						<span className="text-2xs text-neutral-400 font-sans">
							{valueDisplay}
						</span>
					)}
				</div>
			)}

			{/* Slider input */}
			<div className="relative">
				<input
					type="range"
					min={min}
					max={max}
					step={step}
					value={value}
					onChange={handleChange}
					className="w-full cursor-pointer accent-primary-500 font-sans"
				/>
			</div>
		</div>
	);
};

export default Slider;
