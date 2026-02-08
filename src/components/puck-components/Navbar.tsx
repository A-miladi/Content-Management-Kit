import BurgerMenu from '@/components/ui/Icons/BurgerMenu';
import Search from '@/components/ui/Icons/Search';
import Shop from '@/components/ui/Icons/Shop';
import Image from 'next/image';
import React from 'react';

// Define the props for the configurable Navbar
export interface NavbarProps {
	logo: string;
	backgroundColor: string;
	textColor: string;
	menuItems: Array<{
		title: string;
		link: string;
	}>;
	showCategoryMenu: boolean;
	categoryTitle: string;
	showSearchIcon: boolean;
	showCartIcon: boolean;
	showUserIcon: boolean;
	userButtonText: string;
}

export const Navbar: React.FC<NavbarProps> = ({
	logo = '/placeholder-logo.png',
	backgroundColor = '#0D66BD',
	textColor = '#FFFFFF',
	menuItems = [],
	showCategoryMenu = true,
	categoryTitle = 'دسته بندی محصولات',
	showSearchIcon = true,
	showCartIcon = true,
	showUserIcon = true,
	userButtonText = 'ورود | ثبت نام',
}) => {
	// We're not implementing all the functionality here, just the UI structure
	// that can be customized through Puck

	return (
		<header className="lg:pt-6 max-w-[1225px] w-full lg:w-[90%] flex items-center justify-center top-0 md:static sticky z-40">
			<nav
				style={{ backgroundColor: backgroundColor, color: textColor }}
				className="flex w-full h-12 md:h-16 gap-4 justify-between items-center lg:rounded-2xl px-3 flex-1"
			>
				<button className="w-1/4 md:hidden">
					<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
						<path
							d="M4 6H20M4 12H20M4 18H20"
							stroke={textColor}
							strokeWidth="2"
							strokeLinecap="round"
						/>
					</svg>
				</button>

				{logo && (
					<div className="h-2/3 bg-white max-lg:text-2xs w-12 object-cover lg:w-12 rounded-lg text-black items-center justify-center flex">
						<Image
							width={20}
							height={20}
							src={logo}
							alt="logo"
							className="h-full w-full object-contain"
						/>
					</div>
				)}

				<ul
					className="w-3/4 max-md:hidden h-full flex items-center justify-start text-sm font-medium gap-8"
					style={{ color: textColor }}
				>
					{showCategoryMenu && (
						<li className="flex items-center justify-center h-full gap-1 cursor-pointer relative">
							<BurgerMenu color={textColor} size={24} />
							<p>{categoryTitle}</p>
						</li>
					)}

					{menuItems.map((item, index) => (
						<li key={index} className="cursor-pointer text-xs lg:text-sm">
							{item.title}
						</li>
					))}
				</ul>

				<div className="w-1/4 h-full flex items-center justify-end gap-2">
					{showSearchIcon && (
						<button>
							<Search color={textColor} size={20} />
						</button>
					)}

					{showSearchIcon && showCartIcon && (
						<div
							className="w-[1px] h-3"
							style={{ backgroundColor: textColor }}
						/>
					)}

					{showCartIcon && (
						<button className="relative md:flex items-center justify-center">
							<div className="absolute pt-0.5 rounded-full text-center text-2xs text-white font-extrabold -top-1.5 -right-1.5 w-4 h-4 overflow-hidden bg-red-600 flex items-center justify-center">
								0
							</div>
							<Shop color={textColor} size={22} />
						</button>
					)}

					{showCartIcon && showUserIcon && (
						<div
							className="w-[1px] h-3"
							style={{ backgroundColor: textColor }}
						/>
					)}

					{showUserIcon && (
						<button
							className="md:flex h-2/3 items-center md:relative justify-center font-bold text-xs gap-1.5 lg:border-2 bg-transparent rounded-lg lg:py-4 lg:px-2 md:px-1"
							style={{ color: textColor, borderColor: textColor }}
						>
							<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
								<path
									d="M10 10C12.3012 10 14.1667 8.13451 14.1667 5.83334C14.1667 3.53217 12.3012 1.66667 10 1.66667C7.69881 1.66667 5.83331 3.53217 5.83331 5.83334C5.83331 8.13451 7.69881 10 10 10Z"
									stroke={textColor}
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M17.1583 18.3333C17.1583 15.1083 13.95 12.5 10 12.5C6.05001 12.5 2.84167 15.1083 2.84167 18.3333"
									stroke={textColor}
									strokeWidth="1.5"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
							<p className="max-lg:hidden">{userButtonText}</p>
						</button>
					)}
				</div>
			</nav>
		</header>
	);
};

export default Navbar;
