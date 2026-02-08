import { ComponentConfig } from '@measured/puck';
import { Image } from '@/components/puck-components';
import { PuckComponentProps } from './types';

export const imageConfig: ComponentConfig<PuckComponentProps['ImageBlock']> = {
	label: 'تصویر',
	fields: {
		src: {
			type: 'text',
			label: 'آدرس تصویر',
		},
		alt: {
			type: 'text',
			label: 'متن جایگزین',
		},
		width: {
			type: 'text',
			label: 'عرض',
		},
		height: {
			type: 'text',
			label: 'ارتفاع',
		},
		borderRadius: {
			type: 'text',
			label: 'گردی لبه ها',
		},
	},
	defaultProps: {
		src: 'https://placehold.co/600x400',
		alt: 'توضیحات تصویر',
		width: '100%',
		height: 'auto',
		borderRadius: '0px',
	},
	render: (props: PuckComponentProps['ImageBlock']) => <Image {...props} />,
};
