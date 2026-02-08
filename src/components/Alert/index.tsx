import { FC } from 'react';
import Button from '../ui/Button';
import Close from '../ui/Icons/Close';
import Error from '../ui/Icons/Error';
import Warning from '../ui/Icons/Warning';

interface IPageAlertProps {
	title?: string;
	onClose?: () => void;
	action?: () => void;
	description?: string;
	type?: 'error' | 'warning';
}
export const Alert: FC<IPageAlertProps> = ({
	title,
	action,
	onClose,
	description,
	type,
}) => {
	return (
		<div className="w-[434px] bg-state-100 rounded-lg shadow-xl relative shadow-[rgba(1,1,1,0.5)] h-[40%] flex flex-col items-center justify-center">
			<Button
				className="absolute top-2 left-2 w-6 h-6 bg-transparent"
				onClick={onClose}
			>
				<Close color="#e7e7e7" />
			</Button>
			<div className="w-full h-2/5 flex items-center justify-center">
				{type === 'error' ? (
					<Error className="h-2/3" />
				) : (
					<Warning className="h-2/3" />
				)}
			</div>
			<p
				className={`w-full flex items-center text-sm justify-center h-1/5 font-sans ${
					type === 'error' ? 'text-neutral-50' : 'text-yellow-300'
				}`}
			>
				{title}
			</p>
			<div
				className={`w-full px-5 h-2/5 flex  justify-center gap-2 ${
					type === 'warning' ? 'pt-3' : 'items-center'
				}`}
			>
				{type === 'error' ? (
					<>
						<Button
							onClick={action}
							className="bg-red-600 w-1/2 h-1/2 text-neutral-100 p-1 rounded font-sans"
						>
							بله
						</Button>
						<Button
							onClick={onClose}
							className="bg-neutral-900 border border-primary-700 w-1/2 h-1/2 text-neutral-100 p-1 rounded font-sans"
						>
							خیر
						</Button>
					</>
				) : (
					<p className="text-sm text-neutral-50">{description}</p>
				)}
			</div>
		</div>
	);
};
