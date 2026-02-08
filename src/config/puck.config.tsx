import { Config } from '@measured/puck';

import {
	buttonConfig,
	codeEditorConfig,
	contentBoxConfig,
	flexConfig,
	imageConfig,
	simpleTextConfig,
	spaceConfig,
	titleBlockConfig,
} from './index';
import { heroConfig, navbarConfig, footerConfig } from './puck-components';
import { PuckComponentProps } from './types';

export const config: Config<PuckComponentProps> = {
	components: {
		HeadingBlock: titleBlockConfig,
		TextAreaBlock: simpleTextConfig,
		ImageBlock: imageConfig,
		ButtonBlock: buttonConfig,
		ContentBoxBlock: contentBoxConfig,
		CodeEditorBlock: codeEditorConfig,
		FlexBlock: flexConfig,
		SpaceBlock: spaceConfig,
		HeroSliderBlock: heroConfig,
		NavbarBlock: navbarConfig,
		FooterBlock: footerConfig,
	},
	// Organize components into categories
	categories: {
		layouts: {
			title: 'چیدمان‌ها',
			components: ['FlexBlock', 'SpaceBlock'],
			defaultExpanded: false,
		},
		elements: {
			title: 'عناصر',
			components: [
				'HeadingBlock',
				'TextAreaBlock',
				'ImageBlock',
				'ButtonBlock',
				'ContentBoxBlock',
				'CodeEditorBlock',
			],
			defaultExpanded: false,
		},
		sections: {
			title: 'بخش‌ها',
			components: ['HeroSliderBlock', 'NavbarBlock', 'FooterBlock'],
			defaultExpanded: false,
		},
	},
};

export default config;
