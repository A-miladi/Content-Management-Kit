import { FC } from 'react';
import Link from 'next/link';
import Spinner from '@/components/ui/Spinner';
import Trash from '@/components/ui/Icons/trash';

interface Page {
	id: string;
	path: string;
}

interface PageListProps {
	loading: boolean;
	sortedPages: Page[];
	currentPath: string;
	isDeletingPage: boolean;
	handleDeletePage: (page: Page, e: React.MouseEvent) => void;
	handlePageLinkClick: (pageId: string, pagePath: string) => void;
}

export const PageList: FC<PageListProps> = ({
	loading,
	sortedPages,
	currentPath,
	isDeletingPage,
	handleDeletePage,
	handlePageLinkClick,
}) => {
	if (loading) {
		return (
			<p className="text-neutral-100 text-xs font-sans">
				در حال بارگذاری صفحات ...
			</p>
		);
	}

	return (
		<div className="flex-1 overflow-auto">
			<ul className="space-y-2">
				{sortedPages.map((page) => (
					<li
						key={page.id}
						className={`p-2 rounded text-xs ${
							currentPath === page.path
								? 'bg-primary-600 text-white'
								: 'bg-neutral-800 text-neutral-100 hover:bg-neutral-700'
						}`}
					>
						<div className="flex justify-between items-center w-full">
							<Link
								href={`${page.path === '/' ? '' : page.path}/edit`}
								className="flex justify-between items-center flex-grow"
								onClick={() => {
									handlePageLinkClick(page.id, page.path);
								}}
							>
								<span className="truncate font-sans font-xs ">
									{page.path === '/' ? 'صفحه ی اصلی' : page.path}
								</span>
								<span className="text-[10px] opacity-70">{page.path}</span>
							</Link>

							{page.path !== '/' && page.path !== currentPath && (
								<button
									className="mr-2 text-red-400 hover:text-red-500 p-1 rounded-full hover:bg-neutral-700 transition-colors"
									onClick={(e) => handleDeletePage(page, e)}
									disabled={isDeletingPage}
									title="حذف صفحه"
								>
									{isDeletingPage ? (
										<Spinner size="small" />
									) : (
										<Trash size={14} />
									)}
								</button>
							)}
						</div>
					</li>
				))}
			</ul>
		</div>
	);
};
