'use client';

import AddProduct from '@/components/admin/AddProduct';

export type DashboardContentProps =
	| 'VIDEOS'
	| 'INFO'
	| 'PRICE'
	| 'ATTRIBUTE'
	| 'INVENTORY'
	| 'CATEGORIES'
	| 'LINKED_PRODUCT';

function AddProductPage() {
	return (
		<div className="px-8 py-4 w-full">
			<AddProduct />
		</div>
	);
}

export default AddProductPage;
