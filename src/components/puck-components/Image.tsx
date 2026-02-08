import React from 'react';

/**
 * Image component props
 */
export interface ImageProps {
	src: string;
	alt: string;
	width: string;
	height: string;
	borderRadius: string;
}

/**
 * Image component
 *
 * A block for displaying images with custom styling.
 */
export const Image: React.FC<ImageProps> = ({
	src,
	alt,
	width,
	height,
	borderRadius,
}) => (
	<div
		style={{
			padding: '16px',
			direction: 'rtl',
			textAlign: 'center',
		}}
	>
		<img
			src={src}
			alt={alt}
			style={{
				width,
				height,
				borderRadius,
				maxWidth: '100%',
				display: 'block',
				margin: '0 auto',
			}}
		/>
	</div>
);

export default Image;
