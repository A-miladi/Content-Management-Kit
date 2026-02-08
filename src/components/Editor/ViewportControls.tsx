'use client';

import { usePuck } from '@measured/puck';
import { useState, useEffect } from 'react';
import Button from '@/components/ui/Button';
import Laptop from '@/components/ui/Icons/Laptop';
import Phone from '@/components/ui/Icons/Phone';
import Tablet from '@/components/ui/Icons/Tablet';
import { ViewportSizes } from '@/types/puck';
import { useRouter } from 'next/navigation';

// Restore custom event name export
export const PUBLISH_EVENT = 'puck-publish';

interface ViewportControlsProps {
	path?: string;
}

const viewportSizes: ViewportSizes[] = [
	{
		name: 'mobile',
		width: 375,
		height: 'auto',
		icon: (isActive: boolean) => (
			<Phone color={isActive ? '#03DC8E' : '#666'} size={24} />
		),
	},
	{
		name: 'tablet',
		width: 768,
		height: 'auto',
		icon: (isActive: boolean) => (
			<Tablet color={isActive ? '#03DC8E' : '#666'} size={24} />
		),
	},
	{
		name: 'desktop',
		width: 1440,
		height: 'auto',
		icon: (isActive: boolean) => (
			<Laptop color={isActive ? '#03DC8E' : '#666'} size={30} />
		),
	},
];

export const ViewportControls: React.FC<ViewportControlsProps> = ({
	path = '',
}) => {
	const router = useRouter();
	const { appState, dispatch } = usePuck();
	const [isPublishing, setIsPublishing] = useState(false);

	const handleManagementClick = () => {
		router.push('/dashboard');
	};

	const handlePreviewClick = () => {
		let previewPath = path.replace('/edit', '');
		if (path === 'edit' || previewPath === '') {
			previewPath = '/';
		}
		if (!previewPath.startsWith('/')) {
			previewPath = '/' + previewPath;
		}
		previewPath = previewPath.replace('//', '/');
		window.open(previewPath, '_blank');
	};

	const changeViewport = (width: number, height: number | 'auto') => {
		dispatch({
			type: 'setUi',
			ui: {
				viewports: {
					...appState.ui.viewports,
					current: {
						width,
						height,
					},
				},
			},
		});
	};

	// Restore useEffect for 'publish-complete' listener
	useEffect(() => {
		const handlePublishComplete = () => {
			setIsPublishing(false);
		};

		window.addEventListener('publish-complete', handlePublishComplete);

		return () => {
			window.removeEventListener('publish-complete', handlePublishComplete);
		};
	}, []);

	const handlePublish = () => {
		setIsPublishing(true);
		// Dispatch the custom event
		window.dispatchEvent(new CustomEvent(PUBLISH_EVENT));
		// The 'publish-complete' listener will set isPublishing back to false
	};

	return (
		<header className="w-full h-12 pb-1 flex items-center justify-between z-10">
			<section className="w-full h-full flex items-center bg-state-100 justify-between py-1 px-2 rounded-md border border-neutral-700">
				<div className="flex gap-2 items-center justify-start w-1/3 h-full">
					<Button
						onClick={handleManagementClick}
						className="px-4 font-sans h-full bg-transparent hover:bg-neutral-900 border border-primary-700 text-white rounded-md font-medium"
					>
						پنل مدیریت
					</Button>
					<Button
						onClick={handlePublish}
						disabled={isPublishing}
						className={`h-full font-sans px-3 py-1 rounded-md font-medium ${
							isPublishing
								? 'bg-gray-500 text-gray-300'
								: 'bg-primary-800 hover:bg-primary-600 text-white'
						}`}
					>
						{isPublishing ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
					</Button>
				</div>
				<div className="flex items-center justify-center w-1/3 gap-2 h-full">
					<div className="flex gap-3 justify-center items-center h-full">
						{viewportSizes.map((viewport) => (
							<Button
								key={viewport.name}
								onClick={() => changeViewport(viewport.width, viewport.height)}
								className="transition-all flex items-center justify-center bg-transparent"
								title={viewport.name}
							>
								{viewport.icon(
									appState.ui.viewports.current.width === viewport.width
								)}
							</Button>
						))}

						<div className="text-[10px] font-normal text-neutral-500">
							{appState.ui.viewports.current.width}px
						</div>
					</div>
				</div>

				<div className="text-lg font-bold text-primary-400 w-1/3 flex items-center justify-end h-full">
					<Button
						onClick={handlePreviewClick}
						className="px-4 font-sans h-full bg-transparent hover:bg-neutral-900 text-xs border border-primary-700 text-white rounded-md font-normal"
					>
						نمایش صفحه
					</Button>
				</div>
			</section>
		</header>
	);
};

export default ViewportControls;
