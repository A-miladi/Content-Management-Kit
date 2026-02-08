'use client';

import Spinner from '@/components/ui/Spinner';

interface LoadingOverlayProps {
	isLoading: boolean;
	message?: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
	isLoading,
	message = 'در حال بارگذاری...',
}) => {
	if (!isLoading) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-state-300 bg-opacity-80">
			<div className="bg-state-100 rounded-lg p-6 shadow-lg flex flex-col items-center">
				<Spinner size="large" />
				<p className="mt-4 text-neutral-100 font-sans text-sm">{message}</p>
			</div>
		</div>
	);
};

export default LoadingOverlay;
