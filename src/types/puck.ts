import { ReactNode } from 'react';

/**
 * Interface for viewport sizes used in the editor
 */
export interface ViewportSizes {
	/** Name/identifier of the viewport (e.g., mobile, tablet, desktop) */
	name: string;

	/** Width of the viewport in pixels */
	width: number;

	/** Height of the viewport (can be a number or 'auto') */
	height: number | 'auto';

	/** Icon renderer function that takes an isActive boolean parameter */
	icon: (isActive: boolean) => ReactNode;
}

/**
 * Interface for publish events and status
 */
export interface PublishState {
	/** Whether publishing is currently in progress */
	isPublishing: boolean;

	/** Function to trigger the publish action */
	handlePublish: () => void;
}

/**
 * Interface for viewport-related state and actions
 */
export interface ViewportState {
	/** Current width of the viewport */
	currentWidth: number;

	/** Available viewport options */
	viewportSizes: ViewportSizes[];

	/** Function to change the current viewport */
	changeViewport: (width: number, height: number | 'auto') => void;
}
