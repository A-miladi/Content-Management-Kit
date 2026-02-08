import React from 'react';
import Image from 'next/image';

// Define the props for the configurable Footer
export interface FooterProps {
	companyName: string;
	companyDescription: string;
	primaryColor: string;
	backgroundOpacity: string;
	textColor: string;
	quickLinks: Array<{
		label: string;
		link: string;
	}>;
	address: string;
	phoneNumbers: Array<{
		label: string;
		number: string;
	}>;
	socialLinks: Array<{
		type: 'instagram' | 'twitter' | 'telegram' | 'linkedin';
		link: string;
	}>;
	certifications: Array<{
		image: string;
		alt: string;
	}>;
	copyrightText: string;
}

export const Footer: React.FC<FooterProps> = ({
	companyName = 'نام شرکت',
	companyDescription = 'توضیحات شرکت در اینجا قرار می‌گیرد. این متن به صورت پیش‌فرض نمایش داده می‌شود و می‌توانید آن را تغییر دهید.',
	primaryColor = '#0D66BD',
	backgroundOpacity = 'rgba(13, 102, 189, 0.1)',
	textColor = '#FFFFFF',
	quickLinks = [],
	address = 'آدرس شرکت در اینجا قرار می‌گیرد.',
	phoneNumbers = [],
	socialLinks = [],
	certifications = [],
	copyrightText = 'کلیه حقوق این سایت متعلق به شرکت می‌باشد.',
}) => {
	// Helper function to render social media icons
	const renderSocialIcon = (type: string) => {
		switch (type) {
			case 'instagram':
				return (
					<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
						<path
							d="M7.5 5C6.12 5 5 6.12 5 7.5C5 8.88 6.12 10 7.5 10C8.88 10 10 8.88 10 7.5C10 6.12 8.88 5 7.5 5Z"
							fill={primaryColor}
						/>
						<path
							d="M10.75 1.25H4.25C2.59 1.25 1.25 2.59 1.25 4.25V10.75C1.25 12.41 2.59 13.75 4.25 13.75H10.75C12.41 13.75 13.75 12.41 13.75 10.75V4.25C13.75 2.59 12.41 1.25 10.75 1.25ZM7.5 11.25C5.43 11.25 3.75 9.57 3.75 7.5C3.75 5.43 5.43 3.75 7.5 3.75C9.57 3.75 11.25 5.43 11.25 7.5C11.25 9.57 9.57 11.25 7.5 11.25ZM11.5 4.5C11.09 4.5 10.75 4.16 10.75 3.75C10.75 3.34 11.09 3 11.5 3C11.91 3 12.25 3.34 12.25 3.75C12.25 4.16 11.91 4.5 11.5 4.5Z"
							fill={primaryColor}
						/>
					</svg>
				);
			case 'twitter':
				return (
					<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
						<path
							d="M13.75 3.7C13.25 3.93 12.75 4.08 12.2 4.15C12.8 3.8 13.22 3.26 13.43 2.6C12.92 2.93 12.37 3.16 11.78 3.29C11.31 2.73 10.64 2.39 9.89 2.39C8.46 2.39 7.29 3.56 7.29 5C7.29 5.23 7.32 5.45 7.37 5.66C5.2 5.54 3.26 4.5 1.98 2.92C1.73 3.33 1.58 3.81 1.58 4.32C1.58 5.29 2.07 6.14 2.82 6.66C2.4 6.66 2 6.53 1.67 6.35V6.36C1.67 7.61 2.55 8.68 3.76 8.92C3.34 9.05 2.88 9.06 2.45 8.97C2.75 9.5 3.21 9.93 3.78 10.21C4.34 10.49 4.98 10.6 5.6 10.53C4.47 11.43 3.07 11.92 1.62 11.91C1.39 11.91 1.17 11.9 0.95 11.87C2.41 12.79 4.13 13.31 5.89 13.31C9.89 13.31 12.09 9.97 12.09 7.05L12.08 6.67C12.61 6.29 13.06 5.81 13.41 5.26L13.75 3.7Z"
							fill={primaryColor}
						/>
					</svg>
				);
			case 'telegram':
				return (
					<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
						<path
							d="M13.75 2.11L11.89 12.31C11.74 13.08 11.24 13.31 10.59 12.95L7.55 10.69L6.09 12.08C5.93 12.24 5.79 12.38 5.48 12.38L5.7 9.27L11.21 4.27C11.45 4.06 11.16 3.94 10.84 4.15L4.09 8.42L1.09 7.48C0.34 7.26 0.33 6.69 1.25 6.34L12.96 1.66C13.59 1.44 14.13 1.86 13.75 2.11Z"
							fill={primaryColor}
						/>
					</svg>
				);
			case 'linkedin':
				return (
					<svg width="15" height="15" viewBox="0 0 15 15" fill="none">
						<path
							d="M12.5 1.25H2.5C1.81 1.25 1.25 1.81 1.25 2.5V12.5C1.25 13.19 1.81 13.75 2.5 13.75H12.5C13.19 13.75 13.75 13.19 13.75 12.5V2.5C13.75 1.81 13.19 1.25 12.5 1.25ZM5 11.25H3.125V5.625H5V11.25ZM4.0625 4.8125C3.5 4.8125 3.0625 4.375 3.0625 3.8125C3.0625 3.25 3.5 2.8125 4.0625 2.8125C4.625 2.8125 5.0625 3.25 5.0625 3.8125C5.0625 4.375 4.625 4.8125 4.0625 4.8125ZM11.875 11.25H10V8.4375C10 7.8125 10 7 9.125 7C8.25 7 8.125 7.6875 8.125 8.375V11.25H6.25V5.625H8.125V6.4375C8.375 5.9375 9 5.5 9.875 5.5C10.875 5.5 11.875 6.0625 11.875 7.8125V11.25Z"
							fill={primaryColor}
						/>
					</svg>
				);
			default:
				return null;
		}
	};

	return (
		<footer
			className="md:clipPath clipPathPhone flex items-end w-full pt-10 text-center mt-20 overflow-hidden"
			style={{ backgroundColor: backgroundOpacity }}
		>
			<div
				className="md:clipPath clipPathPhone max-md:pb-20 bg-gradient-to-t flex pt-10 md:pt-24 px-4 md:px-20 w-full h-[97%] md:h-[90%] flex-col items-center justify-between pb-8"
				style={{ backgroundColor: primaryColor, color: textColor }}
			>
				<div className="flex justify-between mb-2 max-md:flex-col max-w-[1225px]">
					{/* Company Info */}
					<div className="flex flex-col md:w-1/4 items-start gap-2 py-4">
						<h1 className="text-lg lg:text-2xl font-bold">{companyName}</h1>
						<p className="text-right text-xs lg:text-lg font-normal">
							{companyDescription}
						</p>
					</div>

					{/* Quick Links */}
					<div className="py-4 gap-2 flex flex-col items-start md:mx-4">
						<h1 className="text-sm lg:text-xl font-bold text-right">
							دسترسی آسان
						</h1>
						{quickLinks.map((link, idx) => (
							<li key={idx} className="text-xs lg:text-sm font-normal">
								{link.label}
							</li>
						))}
					</div>

					{/* Contact Info */}
					<div className="flex flex-col py-4 items-start gap-3">
						<h1 className="text-sm lg:text-xl font-bold">تماس با ما</h1>
						<div className="flex md:w-3/4 gap-2 items-start justify-start">
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
								<path
									d="M8 14.6666C11.6819 14.6666 14.6667 11.6819 14.6667 7.99998C14.6667 4.31808 11.6819 1.33331 8 1.33331C4.3181 1.33331 1.33333 4.31808 1.33333 7.99998C1.33333 11.6819 4.3181 14.6666 8 14.6666Z"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M8 10.6667C9.47276 10.6667 10.6667 9.47276 10.6667 8.00001C10.6667 6.52725 9.47276 5.33334 8 5.33334C6.52724 5.33334 5.33333 6.52725 5.33333 8.00001C5.33333 9.47276 6.52724 10.6667 8 10.6667Z"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M13.3333 8H10.6667"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M5.33333 8H2.66666"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M8 5.33334V2.66667"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M8 13.3333V10.6667"
									stroke={textColor}
									strokeWidth="1.2"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</svg>
							<p className="text-right lg:text-sm text-xs">{address}</p>
						</div>

						<div className="flex flex-col gap-2">
							{phoneNumbers.map((item, id) => (
								<div key={id} className="flex gap-1">
									<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
										<path
											d="M14.6667 11.28V13.28C14.6674 13.4657 14.6294 13.6495 14.5548 13.8196C14.4802 13.9897 14.3705 14.142 14.2329 14.2679C14.0954 14.3937 13.9331 14.4901 13.7563 14.5516C13.5795 14.6131 13.3923 14.6386 13.2067 14.6267C11.1723 14.408 9.2309 13.6118 7.56 12.3133C6.01109 11.1243 4.73143 9.61931 3.8 7.89333C2.75144 5.99343 2.11407 3.81418 2 1.56C1.98912 1.35282 2.0168 1.14558 2.08116 0.95183C2.14552 0.758081 2.24534 0.580819 2.37487 0.433375C2.5044 0.285932 2.66176 0.171252 2.84072 0.0953035C3.01968 0.019355 3.21416 -0.0130854 3.40667 0.00666667H5.40667C5.73494 0.00336301 6.05419 0.112568 6.30394 0.314736C6.55368 0.516904 6.71997 0.798875 6.77333 1.12C6.87156 1.81539 7.06064 2.49321 7.33333 3.14C7.44449 3.39763 7.48168 3.68362 7.44044 3.96118C7.39919 4.23875 7.28175 4.49462 7.10667 4.70L6.10667 5.84C6.96783 7.63054 8.25168 9.11354 9.86667 10.1333L10.8667 9C11.054 8.80882 11.2871 8.67833 11.5402 8.62926C11.7932 8.58019 12.0541 8.61417 12.2867 8.72667C12.8559 9.03397 13.4571 9.2502 14.0733 9.37333C14.3923 9.43102 14.6804 9.61755 14.8757 9.89739C15.071 10.1772 15.1604 10.53 15.1467 10.8867L14.6667 11.28Z"
											stroke={textColor}
											strokeWidth="1.2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
									<p className="lg:text-sm text-xs">{item.number}</p>
									<p className="lg:text-sm text-xs"> {item.label}</p>
								</div>
							))}
						</div>

						<div className="flex gap-2 flex-row">
							{socialLinks.map((social, index) => (
								<button
									key={index}
									className="bg-white w-7 h-7 rounded-md flex items-center justify-center"
								>
									{renderSocialIcon(social.type)}
								</button>
							))}
						</div>
					</div>

					{/* Certifications */}
					<div className="flex flex-col gap-2 items-start justify-start py-4">
						<h1 className="text-lg md:text-xl font-bold">
							اعتماد شما افتخار ماست
						</h1>
						<div className="flex gap-2">
							{certifications.map((cert, idx) => (
								<Image
									key={idx}
									src={cert.image}
									width={90}
									height={90}
									alt={cert.alt}
								/>
							))}
							{certifications.length === 0 && (
								<div className="w-[90px] h-[90px] bg-gray-200 rounded-lg flex items-center justify-center">
									<span className="text-xs text-gray-500">گواهی</span>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Copyright */}
				<div
					className="w-full max-w-[1225px] h-10 md:h-12 bg-white rounded-lg flex items-center justify-center text-2xs md:text-sm font-bold"
					style={{ color: primaryColor }}
				>
					{copyrightText}
				</div>
			</div>
		</footer>
	);
};

export default Footer;
