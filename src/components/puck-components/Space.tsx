import React from 'react';

export interface SpaceProps {
	height?: string;
}

/**
 * Space component for adding vertical space between components
 */
export const Space: React.FC<SpaceProps> = ({ height = '16px' }) => {
	return (
		<div
			style={{
				display: 'block',
				height,
				width: '100%',
			}}
			aria-hidden="true"
		/>
	);
};
