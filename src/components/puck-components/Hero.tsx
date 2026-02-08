import ArrowDown from '@/components/ui/Icons/ArrowDown';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

/**
 * HeroProps interface for the Hero slider component
 * Defines the configuration options for the slider
 */
export interface HeroProps {
	slides: Array<{
		desktopSrc: string;
		mobileSrc: string;
		alt: string;
	}>;
	interval?: number;
	borderRadius?: string;
	showControls?: boolean;
	controlsPosition?:
		| 'bottom-right'
		| 'bottom-left'
		| 'bottom-center'
		| 'middle-right'
		| 'middle-left';
	controlsBgColor?: string;
}

// Default placeholder images that we know exist
const DEFAULT_DESKTOP_PLACEHOLDER = '/assets/images/back.webp';
const DEFAULT_MOBILE_PLACEHOLDER = '/assets/images/back.webp';

/**
 * Hero Component
 *
 * A customizable image slider component with desktop and mobile versions.
 * Features:
 * - Separate images for desktop and mobile views
 * - Auto-scrolling with configurable interval
 * - Customizable control buttons with multiple position options
 * - Image error handling with fallbacks
 * - Hydration-safe rendering to prevent server/client mismatch errors
 */
export const Hero: React.FC<HeroProps> = ({
	slides = [],
	interval = 5000,
	borderRadius = '0.5rem',
	showControls = true,
	controlsPosition = 'bottom-right',
	controlsBgColor = '#F5F5F5',
}) => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isClient, setIsClient] = useState(false);
	const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

	// Set isClient to true when component mounts on client side
	// This prevents hydration errors by ensuring images render only on client
	useEffect(() => {
		setIsClient(true);
	}, []);

	// Default slides if none provided
	const heroSlides =
		slides.length > 0
			? slides
			: [
					{
						desktopSrc: DEFAULT_DESKTOP_PLACEHOLDER,
						mobileSrc: DEFAULT_MOBILE_PLACEHOLDER,
						alt: 'اسلاید نمونه',
					},
					{
						desktopSrc: DEFAULT_DESKTOP_PLACEHOLDER,
						mobileSrc: DEFAULT_MOBILE_PLACEHOLDER,
						alt: 'اسلاید نمونه',
					},
				];

	// Auto-scroll based on interval
	useEffect(() => {
		if (interval <= 0) return; // Disable auto-scroll if interval is 0 or negative

		const autoScroll = setInterval(() => {
			nextSlide();
		}, interval);

		return () => clearInterval(autoScroll);
	}, [currentIndex, interval]);

	// Next Slide
	const nextSlide = () => {
		setCurrentIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
	};

	// Previous Slide
	const prevSlide = () => {
		setCurrentIndex((prevIndex) =>
			prevIndex === 0 ? heroSlides.length - 1 : prevIndex - 1
		);
	};

	// Get controls position classes
	const getControlsPositionClasses = () => {
		switch (controlsPosition) {
			case 'bottom-left':
				return 'bottom-5 left-5';
			case 'bottom-center':
				return 'bottom-5 left-1/2 transform -translate-x-1/2';
			case 'middle-right':
				return 'top-1/2 right-5 transform -translate-y-1/2';
			case 'middle-left':
				return 'top-1/2 left-5 transform -translate-y-1/2';
			case 'bottom-right':
			default:
				return 'bottom-5 right-5';
		}
	};

	// Determine image src (with fallback)
	const getImageSrc = (
		src: string,
		type: 'desktop' | 'mobile',
		index: number
	) => {
		const key = `${type}-${index}`;

		// If there was an error loading the image, use the default placeholder
		if (imageErrors[key]) {
			return type === 'desktop'
				? DEFAULT_DESKTOP_PLACEHOLDER
				: DEFAULT_MOBILE_PLACEHOLDER;
		}

		// If the src is empty or invalid (e.g., just a space), use the default placeholder
		if (!src || src.trim() === '') {
			return type === 'desktop'
				? DEFAULT_DESKTOP_PLACEHOLDER
				: DEFAULT_MOBILE_PLACEHOLDER;
		}

		return src;
	};

	// Handle image error once to prevent loops
	const handleImageError = (key: string) => {
		if (!imageErrors[key]) {
			setImageErrors((prev) => ({
				...prev,
				[key]: true,
			}));
		}
	};

	// Simple image renderer component to handle errors
	const SafeImage = ({
		src,
		alt,
		type,
		index,
	}: {
		src: string;
		alt: string;
		type: 'desktop' | 'mobile';
		index: number;
	}) => {
		const key = `${type}-${index}`;
		const imageSrc = getImageSrc(src, type, index);

		// If we're already using a placeholder, don't set the error handler to avoid loops
		const isUsingPlaceholder =
			imageSrc === DEFAULT_DESKTOP_PLACEHOLDER ||
			imageSrc === DEFAULT_MOBILE_PLACEHOLDER;

		return (
			<Image
				src={imageSrc}
				alt={alt || 'Slider image'}
				className="object-cover"
				fill={true}
				sizes={
					type === 'desktop'
						? '(min-width: 768px) 100vw, 0'
						: '(max-width: 767px) 100vw, 0'
				}
				priority={index === 0}
				onError={isUsingPlaceholder ? undefined : () => handleImageError(key)}
				unoptimized // This helps avoid hydration issues with external images
			/>
		);
	};

	// Use a fixed aspect ratio wrapper to prevent layout shifts
	return (
		<div className="relative md:w-[90%] mx-auto" style={{ maxWidth: '1225px' }}>
			{/* Desktop Slider */}
			<div
				className="w-full overflow-hidden md:shadow-lg hidden md:block"
				style={{ borderRadius }}
			>
				<div
					className="flex transition-transform duration-700 ease-in-out"
					style={{ transform: `translateX(-${currentIndex * 100}%)` }}
				>
					{heroSlides.map((item, index) => (
						<div
							className="flex-[0_0_100%] min-w-0 relative aspect-[16/9]"
							key={index}
						>
							{isClient && (
								<SafeImage
									src={item.desktopSrc}
									alt={item.alt}
									type="desktop"
									index={index}
								/>
							)}
						</div>
					))}
				</div>
			</div>

			{/* Mobile Slider */}
			<div
				className="w-full overflow-hidden shadow-lg md:hidden"
				style={{ borderRadius }}
			>
				<div
					className="flex transition-transform duration-700 ease-in-out"
					style={{ transform: `translateX(-${currentIndex * 100}%)` }}
				>
					{heroSlides.map((item, idx) => (
						<div
							className="flex-[0_0_100%] min-w-0 relative aspect-[4/3]"
							key={idx}
						>
							{isClient && (
								<SafeImage
									src={item.mobileSrc}
									alt={item.alt}
									type="mobile"
									index={idx}
								/>
							)}
						</div>
					))}
				</div>
			</div>

			{showControls && (
				<div
					className={`flex gap-2 absolute ${getControlsPositionClasses()} z-10`}
				>
					<button
						className="w-7 h-7 -rotate-90 flex items-center justify-center rounded-md"
						onClick={prevSlide}
						style={{ backgroundColor: controlsBgColor }}
					>
						<ArrowDown color="black" />
					</button>
					<button
						className="w-7 h-7 rotate-90 flex items-center justify-center rounded-md"
						onClick={nextSlide}
						style={{ backgroundColor: controlsBgColor }}
					>
						<ArrowDown color="black" />
					</button>
				</div>
			)}
		</div>
	);
};

export default Hero;
