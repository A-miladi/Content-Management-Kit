import React from 'react';
import { ComponentConfig } from '@measured/puck';
import { Navbar } from '../../components/puck-components';
import { FieldRenderProps, PuckComponentProps } from './types';
import { ColorBoxField } from '@/components/puck-fields';

/**
 * Navbar component configuration
 */
export const navbarConfig: ComponentConfig<PuckComponentProps['NavbarBlock']> =
	{
		label: 'منوی سایت',
		fields: {
			logo: {
				type: 'text',
				label: 'آدرس لوگو',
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
			textColor: {
				type: 'text',
				label: 'رنگ متن',
			},
			menuItems: {
				type: 'array',
				label: 'آیتم‌های منو',
				defaultItemProps: {
					title: 'صفحه جدید',
					link: '#',
				},
				arrayFields: {
					title: {
						type: 'text',
						label: 'عنوان',
					},
					link: {
						type: 'text',
						label: 'لینک',
					},
				},
			},
			showCategoryMenu: {
				type: 'radio',
				label: 'نمایش منوی دسته‌بندی',
				options: [
					{ label: 'بله', value: 'true' },
					{ label: 'خیر', value: 'false' },
				],
			},
			categoryTitle: {
				type: 'text',
				label: 'عنوان منوی دسته‌بندی',
			},
			showSearchIcon: {
				type: 'radio',
				label: 'نمایش آیکون جستجو',
				options: [
					{ label: 'بله', value: 'true' },
					{ label: 'خیر', value: 'false' },
				],
			},
			showCartIcon: {
				type: 'radio',
				label: 'نمایش آیکون سبد خرید',
				options: [
					{ label: 'بله', value: 'true' },
					{ label: 'خیر', value: 'false' },
				],
			},
			showUserIcon: {
				type: 'radio',
				label: 'نمایش آیکون کاربر',
				options: [
					{ label: 'بله', value: 'true' },
					{ label: 'خیر', value: 'false' },
				],
			},
			userButtonText: {
				type: 'text',
				label: 'متن دکمه کاربر',
			},
		},
		defaultProps: {
			logo: '/placeholder-logo.png',
			backgroundColor: '#0D66BD',
			textColor: '#FFFFFF',
			menuItems: [
				{
					title: 'صفحه اصلی',
					link: '#',
				},
				{
					title: 'بلاگ',
					link: '#',
				},
				{
					title: 'درباره ما',
					link: '#',
				},
				{
					title: 'تماس با ما',
					link: '#',
				},
			],
			showCategoryMenu: true,
			categoryTitle: 'دسته بندی محصولات',
			showSearchIcon: true,
			showCartIcon: true,
			showUserIcon: true,
			userButtonText: 'ورود | ثبت نام',
		},
		render: (props: PuckComponentProps['NavbarBlock']) => <Navbar {...props} />,
	};
