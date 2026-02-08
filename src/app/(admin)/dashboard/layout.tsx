'use client';
import { getWebsiteData } from '@/app/path/[...path]/actions';
import TopBar from '@/components/admin/TopBar';
import { MISAN_CMS_TOKEN } from '@/services';
import { useWebInfoStore } from '@/store/useWebInfoStore';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import toast from 'react-hot-toast';

function DashboardLayout({ children }: { children: React.ReactNode }) {
	const router = useRouter();
	const { setWebInfo } = useWebInfoStore();
	const handleGetWebsiteData = async () => {
		try {
			const websiteData = await getWebsiteData();
			setWebInfo(websiteData);
		} catch (error) {
			toast.error(error);
		}
	};

	useEffect(() => {
		const token = localStorage.getItem(MISAN_CMS_TOKEN);
		if (!token) {
			router.push('/admin-login');
			return;
		}
		handleGetWebsiteData();
	}, [router]);

	return (
		<>
			<TopBar />
			{children}
		</>
	);
}

export default DashboardLayout;
