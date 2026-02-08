import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { defaultFontBox } from './baseConfig';
import { FieldRenderProps, PuckComponentProps } from './types';
import { ColorBoxField, FontBoxField } from '@/components/puck-fields';
import { Button } from '@/components/puck-components';

export const buttonConfig: ComponentConfig<PuckComponentProps['ButtonBlock']> =
	{
		label: 'دکمه',
		fields: {
			text: {
				type: 'text',
				label: 'متن دکمه',
			},
			link: {
				type: 'text',
				label: 'لینک',
			},
			textColor: {
				type: 'custom',
				label: 'رنگ متن',
				render: ({ name, value, onChange, field }: FieldRenderProps) => {
					return (
						<ColorBoxField
							name={name}
							value={value}
							onChange={onChange}
							field={field}
							label="رنگ متن"
							id={`field-${name}`}
						/>
					);
				},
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
			fontBox: {
				type: 'custom',
				label: 'تنظیمات فونت',
				render: ({ name, value, onChange, field }: FieldRenderProps) => {
					return (
						<FontBoxField
							name={name}
							value={value}
							onChange={onChange}
							field={field}
							label="تنظیمات فونت"
							id={`field-${name}`}
						/>
					);
				},
			},
			borderRadius: {
				type: 'text',
				label: 'گردی لبه ها',
			},
			isFullWidth: {
				type: 'radio',
				label: 'تمام عرض',
				options: [
					{ label: 'بله', value: 'true' },
					{ label: 'خیر', value: 'false' },
				],
			},
		},
		defaultProps: {
			text: 'کلیک کنید',
			link: '#',
			textColor: '#ffffff',
			backgroundColor: '#0070f3',
			fontBox: defaultFontBox,
			borderRadius: '4px',
			isFullWidth: false,
		},
		render: (props: PuckComponentProps['ButtonBlock']) => <Button {...props} />,
	};
