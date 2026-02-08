import React from 'react';
import { DropZone } from '@measured/puck';

export interface FlexProps {
	direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
	gap?: string;
	justifyContent?:
		| 'flex-start'
		| 'flex-end'
		| 'center'
		| 'space-between'
		| 'space-around'
		| 'space-evenly';
	alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
	wrap?: 'nowrap' | 'wrap' | 'wrap-reverse';
	backgroundColor?: string;
	padding?: string;
	borderRadius?: string;
	children?: React.ReactNode;
}

/**
 * Flex layout component for creating CSS flexbox layouts with nested components
 */
export const Flex: React.FC<FlexProps> = ({
	direction = 'row',
	gap = '16px',
	justifyContent = 'flex-start',
	alignItems = 'stretch',
	wrap = 'nowrap',
	backgroundColor = 'transparent',
	padding = '0',
	borderRadius = '0',
}) => {
	return (
		<div
			className="flex"
			style={{
				display: 'flex',
				flexDirection: direction,
				flexWrap: wrap,
				gap,
				justifyContent,
				alignItems,
				backgroundColor,
				padding,
				borderRadius,
				minHeight: '50px', // Add minimum height to make it easier to drop components
				width: '100%', // Ensure the flex container takes full width
			}}
		>
			<DropZone
				zone="flex-content"
				minEmptyHeight={100}
				collisionAxis="dynamic"
				style={{
					width: '100%',
					display: 'flex',
					flexDirection: direction,
					flexWrap: wrap,
					gap,
				}}
			/>
		</div>
	);
};
