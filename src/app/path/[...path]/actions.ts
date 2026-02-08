'use server';

import { API_URL } from '@/constants/api';
import { IGetWebsitesResponse } from '@/services/website';
import { headers } from 'next/headers';

export async function getWebsiteData() {
	const headersList = await headers();
	const host = headersList.get('host') || '';

	let websiteData;
	if (host.includes('misancms.com')) {
		const subdomain = host.split('.')[0];
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_URL}/websites/subdomain/${subdomain}`
		);
		const res: IGetWebsitesResponse = await response.json();
		websiteData = res.data;
	} else {
		const response = await fetch(
			`${process.env.API_URL}/websites/domain/${host}`
		);
		const res: IGetWebsitesResponse = await response.json();
		websiteData = res.data;
	}

	return websiteData;
}

export async function getPageData(websiteId: string, pagePath: string) {
	const response = await fetch(
		`${process.env.NEXT_PUBLIC_API_URL}${API_URL.FindPageByPath}?websiteId=${websiteId}&path=${pagePath}`,
		{
			headers: {
				Accept: 'application/json',
			},
		}
	);

	return response.json();
}
