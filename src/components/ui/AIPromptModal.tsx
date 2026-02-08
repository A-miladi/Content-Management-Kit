import React, { useState } from 'react';
import Modal from './Modal';

interface AIPromptModalProps {
	isOpen: boolean;
	onClose: () => void;
	onSubmit: (prompt: string) => void;
	initialPrompt?: string;
}

const AIPromptModal: React.FC<AIPromptModalProps> = ({
	isOpen,
	onClose,
	onSubmit,
	initialPrompt = '',
}) => {
	const [prompt, setPrompt] = useState(initialPrompt);
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (!prompt.trim()) return;

		setIsLoading(true);
		try {
			onSubmit(prompt);
		} finally {
			setIsLoading(false);
			// Don't close the modal until we get a successful response
		}
	};

	return (
		<Modal isOpen={isOpen} onClose={onClose}>
			<div className="bg-state-100 p-6 rounded-lg w-full max-w-lg">
				<h2 className="text-xl font-bold mb-4 text-white">دستیار هوش مصنوعی</h2>
				<p className="text-neutral-300 mb-4">
					آنچه را که می‌خواهید ایجاد کنید توضیح دهید و اجازه دهید هوش مصنوعی به
					شما در ایجاد محتوا کمک کند.
				</p>

				<form onSubmit={handleSubmit}>
					<textarea
						className="w-full p-3 rounded bg-gray-700 text-white border border-neutral-600 min-h-[150px] focus:outline-none focus:ring-2 focus:ring-primary-500"
						value={prompt}
						onChange={(e) => setPrompt(e.target.value)}
						placeholder="مثال: یک پاراگراف درباره مزایای محصول ما بنویسید..."
						disabled={isLoading}
						autoFocus
					/>

					<div className="flex justify-end mt-4 gap-2">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-500 transition-colors"
							disabled={isLoading}
						>
							انصراف
						</button>
						<button
							type="submit"
							className="px-4 py-2 rounded bg-primary-600 text-white hover:bg-primary-500 transition-colors flex items-center gap-2"
							disabled={isLoading || !prompt.trim()}
						>
							{isLoading ? (
								<>
									<span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
									<span>در حال تولید...</span>
								</>
							) : (
								'تولید محتوا'
							)}
						</button>
					</div>
				</form>
			</div>
		</Modal>
	);
};

export default AIPromptModal;
