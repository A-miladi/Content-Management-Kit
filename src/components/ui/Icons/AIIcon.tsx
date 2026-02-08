import React from 'react';

interface AIIconProps {
	className?: string;
}

const AIIcon: React.FC<AIIconProps> = ({ className = '' }) => {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={`${className}`}
			width="16"
			height="16"
		>
			<path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 0 6h-1v1a4 4 0 0 1-8 0v-1H7a3 3 0 0 1 0-6h1V6a4 4 0 0 1 4-4z"></path>
			<circle cx="17" cy="17" r="1"></circle>
			<circle cx="12" cy="17" r="1"></circle>
			<circle cx="7" cy="17" r="1"></circle>
		</svg>
	);
};

export default AIIcon;
