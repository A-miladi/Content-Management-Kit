import { FC } from 'react';
import Button from '@/components/ui/Button';
import TextInput from '@/components/ui/TextInput';
import Spinner from '@/components/ui/Spinner';

interface CreatePageFormProps {
	newPageName: string;
	setNewPageName: (value: string) => void;
	error: string | null;
	inputError: string | null;
	setInputError: (value: string | null) => void;
	isCreatingPage: boolean;
	handleCreatePage: () => void;
	isEnglishInput: (text: string) => boolean;
}

export const CreatePageForm: FC<CreatePageFormProps> = ({
	newPageName,
	setNewPageName,
	error,
	inputError,
	setInputError,
	isCreatingPage,
	handleCreatePage,
	isEnglishInput,
}) => {
	return (
		<div className="mb-4">
			<div className="flex flex-col">
				<div className="flex">
					<TextInput
						placeholder="صفحه جدید (انگلیسی فقط)"
						value={newPageName}
						onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
							const input = e.target.value;
							setNewPageName(input);

							if (input && !isEnglishInput(input)) {
								setInputError('لطفاً فقط از حروف انگلیسی استفاده کنید');
							} else {
								setInputError(null);
							}
						}}
						className={`text-[9px] font-sans border ${
							inputError ? 'border-red-500' : 'border-neutral-700'
						} rounded-md py-2 w-[130px] text-left`}
						dir="ltr"
					/>
					<Button
						onClick={handleCreatePage}
						disabled={
							isCreatingPage || !newPageName.trim() || inputError !== null
						}
						className="text-[10px] font-sans bg-primary-600 text-white p-1"
					>
						{isCreatingPage ? <Spinner /> : 'ایجاد'}
					</Button>
				</div>
				{inputError && (
					<p className="text-red-500 text-[9px] mt-1 font-sans">{inputError}</p>
				)}
				{error && (
					<p className="text-red-500 text-xs mt-1 font-sans">{error}</p>
				)}
			</div>
		</div>
	);
};
