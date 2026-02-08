'use client';

import { Puck, usePuck } from '@measured/puck';
import { useState, useEffect, useRef } from 'react';
import Button from '@/components/ui/Button';
import File from '@/components/ui/Icons/File';

type TabType = 'styles' | 'blocks' | 'publicStyle';

const EditorContent = ({ selectedTab }: { selectedTab: TabType }) => {
	const { selectedItem } = usePuck();
	const isComponentSelected = selectedItem !== null;

	return (
		<>
			{selectedTab === 'styles' && isComponentSelected ? (
				<div className="px-1 py-4">
					<Puck.Fields />
				</div>
			) : selectedTab === 'styles' ? (
				<div className="w-full h-full flex flex-col items-center px-1 py-4 gap-6">
					<File color="#00BE77" size={64} />
					<p className="text-neutral-100 text-xs font-normal font-sans">
						لطفا یک بخش را از صفحه انتخاب کنید
					</p>
				</div>
			) : null}

			{selectedTab === 'blocks' && (
				<div className="px-1 py-4">
					<Puck.Components />
				</div>
			)}

			{selectedTab === 'publicStyle' && (
				<div className="px-1 py-4 text-xs font-normal font-sans text-neutral-100 items-center justify-center flex">
					استایل های عمومی وب سایت
				</div>
			)}
		</>
	);
};

export const EditorSidebar: React.FC = () => {
	const [selectedTab, setSelectedTab] = useState<TabType>('blocks');
	const { selectedItem } = usePuck();
	const prevSelectedRef = useRef<boolean>(false);
	const isComponentSelected = selectedItem !== null;

	// Handle automatic tab switching on component selection
	useEffect(() => {
		// Only switch to styles tab when component is newly selected
		if (isComponentSelected && !prevSelectedRef.current) {
			setSelectedTab('styles');
		}
		// Update the ref to track changes
		prevSelectedRef.current = isComponentSelected;
	}, [isComponentSelected]);

	return (
		<section className="w-full h-full bg-state-100 border rounded-sm border-neutral-700 ">
			<div className="flex justify-between border-b border-neutral-600">
				<Button
					onClick={() => setSelectedTab('blocks')}
					className={`p-2 text-center text-xs bg-transparent font-normal font-sans ${
						selectedTab === 'blocks'
							? 'text-primary-600 border-b border-primary-600 rounded-none font-bold'
							: 'text-neutral-100'
					}`}
				>
					بخش ها
				</Button>
				<Button
					onClick={() => setSelectedTab('styles')}
					className={`p-2 text-center text-xs bg-transparent font-normal font-sans ${
						selectedTab === 'styles'
							? 'text-primary-600 border-b border-primary-600 rounded-none font-bold'
							: 'text-neutral-100'
					}`}
				>
					طراحی
				</Button>
				<Button
					onClick={() => setSelectedTab('publicStyle')}
					className={`p-2 text-xs font-normal bg-transparent text-center font-sans ${
						selectedTab === 'publicStyle'
							? 'text-primary-600 border-b border-primary-600 rounded-none font-bold'
							: 'text-neutral-100'
					}`}
				>
					عمومی
				</Button>
			</div>
			<div className="overflow-auto h-full pb-6">
				<EditorContent selectedTab={selectedTab} />
			</div>
		</section>
	);
};

export default EditorSidebar;
