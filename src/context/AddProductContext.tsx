'use client';

import { DashboardContentProps } from '@/app/(admin)/dashboard/product/add-product/page';
import { createContext, ReactNode, useContext, useState } from 'react';

interface IAddProductContextType {
	currentContent: DashboardContentProps;
	setCurrentContent: (content: DashboardContentProps) => void;
}

const ContentContext = createContext<IAddProductContextType | undefined>(
	undefined
);

export function AddProductContextProvider({
	children,
}: {
	children: ReactNode;
}) {
	const [currentContent, setCurrentContent] =
		useState<DashboardContentProps>('INFO');

	return (
		<ContentContext.Provider value={{ currentContent, setCurrentContent }}>
			{children}
		</ContentContext.Provider>
	);
}

export function useAddProductContext() {
	const context = useContext(ContentContext);
	if (context === undefined) {
		throw new Error(
			'useAddProductContext must be used within a ContentProvider'
		);
	}
	return context;
}
