import { ComponentConfig } from '@measured/puck';
import { TextInputWithAI, TitleBlock } from '@/components/puck-components';
import { ColorBoxField, FontBoxField } from '@/components/puck-fields';
import { headingFontBox } from './baseConfig';
import { FieldRenderProps, PuckComponentProps } from './types';

export const titleBlockConfig: ComponentConfig<
	PuckComponentProps['HeadingBlock']
> = {
	label: 'بلوک عنوان',
	fields: {
		title: {
			type: 'custom',
			label: 'متن عنوان',
			render: ({ name, value, onChange, field }: FieldRenderProps) => {
				return (
					<TextInputWithAI
						name={name}
						value={value}
						onChange={onChange}
						field={field}
						label="متن عنوان"
						id={`field-${name}`}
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
		title: 'عنوان جدید',
		textColor: '#000000',
		backgroundColor: 'transparent',
		fontBox: headingFontBox,
		textAlign: 'right',
	},
	render: (props: PuckComponentProps['HeadingBlock']) => (
		<TitleBlock {...props} />
	),
};
