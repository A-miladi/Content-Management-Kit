import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { Footer } from '../../components/puck-components';
import { PuckComponentProps } from './types';

/**
 * Footer component configuration
 */
export const footerConfig: ComponentConfig<PuckComponentProps['FooterBlock']> =
	{
		label: 'فوتر سایت',
		fields: {
			companyName: {
				type: 'text',
				label: 'نام شرکت',
			},
			companyDescription: {
				type: 'textarea',
				label: 'توضیحات شرکت',
			},
			primaryColor: {
				type: 'text',
				label: 'رنگ اصلی',
			},
			backgroundOpacity: {
				type: 'text',
				label: 'رنگ پس زمینه با شفافیت',
			},
			textColor: {
				type: 'text',
				label: 'رنگ متن',
			},
			quickLinks: {
				type: 'array',
				label: 'لینک‌های سریع',
				defaultItemProps: {
					label: 'لینک جدید',
					link: '#',
				},
				arrayFields: {
					label: {
						type: 'text',
						label: 'عنوان',
					},
					link: {
						type: 'text',
						label: 'لینک',
					},
				},
			},
			address: {
				type: 'textarea',
				label: 'آدرس',
			},
			phoneNumbers: {
				type: 'array',
				label: 'شماره‌های تماس',
				defaultItemProps: {
					label: '(واحد)',
					number: '000-0000000',
				},
				arrayFields: {
					label: {
						type: 'text',
						label: 'عنوان',
					},
					number: {
						type: 'text',
						label: 'شماره',
					},
				},
			},
			socialLinks: {
				type: 'array',
				label: 'شبکه‌های اجتماعی',
				defaultItemProps: {
					type: 'instagram',
					link: '#',
				},
				arrayFields: {
					type: {
						type: 'select',
						label: 'نوع',
						options: [
							{ label: 'اینستاگرام', value: 'instagram' },
							{ label: 'توییتر', value: 'twitter' },
							{ label: 'تلگرام', value: 'telegram' },
							{ label: 'لینکدین', value: 'linkedin' },
						],
					},
					link: {
						type: 'text',
						label: 'لینک',
					},
				},
			},
			certifications: {
				type: 'array',
				label: 'گواهی‌ها',
				defaultItemProps: {
					image: '/placeholder-certification.png',
					alt: 'گواهی',
				},
				arrayFields: {
					image: {
						type: 'text',
						label: 'تصویر',
					},
					alt: {
						type: 'text',
						label: 'متن جایگزین',
					},
				},
			},
			copyrightText: {
				type: 'text',
				label: 'متن کپی‌رایت',
			},
		},
		defaultProps: {
			companyName: 'نام شرکت',
			companyDescription:
				'توضیحات شرکت در اینجا قرار می‌گیرد. این متن به صورت پیش‌فرض نمایش داده می‌شود و می‌توانید آن را تغییر دهید.',
			primaryColor: '#0D66BD',
			backgroundOpacity: 'rgba(13, 102, 189, 0.1)',
			textColor: '#FFFFFF',
			quickLinks: [
				{ label: 'محصولات', link: '#' },
				{ label: 'مقالات ما', link: '#' },
				{ label: 'پرفروش ها', link: '#' },
				{ label: 'جدید ترین ها', link: '#' },
			],
			address: 'آدرس شرکت در اینجا قرار می‌گیرد.',
			phoneNumbers: [
				{ label: '(واحد فروش)', number: '021-12346789' },
				{ label: '(واحد خدمات پس از فروش)', number: '021-12345678' },
			],
			socialLinks: [
				{ type: 'instagram', link: '#' },
				{ type: 'twitter', link: '#' },
				{ type: 'telegram', link: '#' },
				{ type: 'linkedin', link: '#' },
			],
			certifications: [
				{ image: '/placeholder-certification.png', alt: 'گواهی 1' },
				{ image: '/placeholder-certification.png', alt: 'گواهی 2' },
			],
			copyrightText: 'کلیه حقوق این سایت متعلق به شرکت می‌باشد. Copyright 1403',
		},
		render: (props: PuckComponentProps['FooterBlock']) => <Footer {...props} />,
	};
