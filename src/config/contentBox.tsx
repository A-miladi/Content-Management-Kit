import { ComponentConfig } from '@measured/puck';
import { ContentBox } from '@/components/puck-components';
import { ColorBoxField, FontBoxField } from '@/components/puck-fields';
import { defaultFontBox } from './baseConfig';
import { FieldRenderProps, PuckComponentProps } from './types';

export const contentBoxConfig: ComponentConfig<
	PuckComponentProps['ContentBoxBlock']
> = {
	label: 'باکس محتوا',
	fields: {
		title: {
			type: 'text',
			label: 'عنوان',
		},
		content: {
			type: 'textarea',
			label: 'محتوا',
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
		borderColor: {
			type: 'custom',
			label: 'رنگ حاشیه',
			render: ({ name, value, onChange, field }: FieldRenderProps) => {
				return (
					<ColorBoxField
						name={name}
						value={value}
						onChange={onChange}
						field={field}
						label="رنگ حاشیه"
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
		padding: {
			type: 'text',
			label: 'فاصله داخلی',
		},
	},
	defaultProps: {
		title: 'عنوان باکس',
		content: 'محتوای باکس را اینجا وارد کنید.',
		backgroundColor: 'rgba(255, 255, 255, 0.1)',
		borderColor: 'rgba(255, 255, 255, 0.2)',
		fontBox: defaultFontBox,
		borderRadius: '8px',
		padding: '16px',
	},
	render: (props: PuckComponentProps['ContentBoxBlock']) => (
		<ContentBox {...props} />
	),
};
