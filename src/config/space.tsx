import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { Space } from '@/components/puck-components';
import { PuckComponentProps } from './types';

export const spaceConfig: ComponentConfig<PuckComponentProps['SpaceBlock']> = {
	label: 'فاصله',
	fields: {
		height: {
			type: 'text',
			label: 'ارتفاع',
		},
	},
	defaultProps: {
		height: '16px',
	},
	render: (props: PuckComponentProps['SpaceBlock']) => {
		return React.createElement(Space, props);
	},
};
