import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { Flex } from '@/components/puck-components';
import { FieldRenderProps, PuckComponentProps } from './types';
import { ColorBoxField } from '@/components/puck-fields';

/**
 * Flex component configuration
 */
export const flexConfig: ComponentConfig<PuckComponentProps['FlexBlock']> = {
	label: 'فلکس',
	fields: {
		direction: {
			type: 'select',
			label: 'جهت',
			options: [
				{ label: 'ردیف', value: 'row' },
				{ label: 'ردیف معکوس', value: 'row-reverse' },
				{ label: 'ستون', value: 'column' },
				{ label: 'ستون معکوس', value: 'column-reverse' },
			],
		},
		gap: {
			type: 'text',
			label: 'فاصله',
		},
		justifyContent: {
			type: 'select',
			label: 'تراز افقی',
			options: [
				{ label: 'شروع', value: 'flex-start' },
				{ label: 'مرکز', value: 'center' },
				{ label: 'پایان', value: 'flex-end' },
				{ label: 'بین', value: 'space-between' },
				{ label: 'دور', value: 'space-around' },
				{ label: 'مساوی', value: 'space-evenly' },
			],
		},
		alignItems: {
			type: 'select',
			label: 'تراز عمودی',
			options: [
				{ label: 'شروع', value: 'flex-start' },
				{ label: 'مرکز', value: 'center' },
				{ label: 'پایان', value: 'flex-end' },
				{ label: 'کشیده', value: 'stretch' },
			],
		},
		wrap: {
			type: 'select',
			label: 'خط شکنی',
			options: [
				{ label: 'بدون خط شکنی', value: 'nowrap' },
				{ label: 'خط شکنی', value: 'wrap' },
				{ label: 'خط شکنی معکوس', value: 'wrap-reverse' },
			],
		},
		backgroundColor: {
			type: 'custom',
			label: 'رنگ پس زمینه',
			render: ({ name, value, onChange, field }: FieldRenderProps) => {
				return (
					<ColorBoxField
						name={name}
						value={value}
						onChange={onChange}
						field={field}
						label="رنگ پس زمینه"
						id={`field-${name}`}
					/>
				);
			},
		},
		padding: {
			type: 'text',
			label: 'حاشیه داخلی',
		},
		borderRadius: {
			type: 'text',
			label: 'شعاع گرد گوشه',
		},
	},
	defaultProps: {
		direction: 'row',
		gap: '16px',
		justifyContent: 'flex-start',
		alignItems: 'flex-start',
		wrap: 'nowrap',
		backgroundColor: '#ffffff',
		padding: '0',
		borderRadius: '0',
	},
	render: (props: PuckComponentProps['FlexBlock']) => {
		return React.createElement(Flex, props);
	},
};
