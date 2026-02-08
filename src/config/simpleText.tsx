import { ComponentConfig } from '@measured/puck';

import { SimpleText, TextAreaWithAI } from '@/components/puck-components';
import { ColorBoxField, FontBoxField } from '@/components/puck-fields';
import { defaultFontBox } from './baseConfig';
import { FieldRenderProps, PuckComponentProps } from './types';

/**
 * Simple Text component configuration
 */
export const simpleTextConfig: ComponentConfig<
	PuckComponentProps['TextAreaBlock']
> = {
	label: 'متن ساده',
	fields: {
		content: {
			type: 'custom',
			label: 'محتوا',
			render: ({ name, value, onChange, field }: FieldRenderProps) => {
				return (
					<TextAreaWithAI
						name={name}
						value={value}
						onChange={onChange}
						field={field}
						label="محتوا"
						id={`field-${name}`}
						rows={8}
					/>
				);
			},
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
		padding: {
			type: 'select',
			label: 'فاصله داخلی',
			options: [
				{ label: 'کم', value: '16px' },
				{ label: 'متوسط', value: '24px' },
				{ label: 'زیاد', value: '32px' },
			],
		},
		textAlign: {
			type: 'select',
			label: 'چینش متن',
			options: [
				{ label: 'راست', value: 'right' },
				{ label: 'وسط', value: 'center' },
				{ label: 'چپ', value: 'left' },
			],
		},
	},
	defaultProps: {
		content: 'این یک متن نمونه است. لطفا آن را ویرایش کنید.',
		textColor: '#000000',
		backgroundColor: '#ffffff',
		fontBox: defaultFontBox,
		padding: '24px',
		textAlign: 'right',
	},
	render: (props: PuckComponentProps['TextAreaBlock']) => (
		<SimpleText {...props} />
	),
};
