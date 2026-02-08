"use client";

import { API_URL } from "@/constants/api";
import useDelete from "@/hooks/useDelete";
import useFetch from "@/hooks/useFetch";
import usePost from "@/hooks/usePost";
import { GetPageResponse, PageSelectionProps } from "@/services/page";
import { useNavigationStore } from "@/store/navigationStore";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CreatePageForm } from "./CreatePageForm";
import { DeletePageModal } from "./DeletePageModal";
import { PageList } from "./PageList";
import toast from "react-hot-toast";

interface CreatePageResponse {
  status: number;
  message: string;
  data: {
    path: string;
  };
}

interface CreatePagePayload {
  path: string;
  content: Record<string, unknown>;
  websiteId: string;
}

export const PageSelection: React.FC<PageSelectionProps> = ({
  currentPath,
  websiteData,
}) => {
  const router = useRouter();
  const { startLoading, setActivePage } = useNavigationStore();
  const [newPageName, setNewPageName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [pageToDelete, setPageToDelete] = useState<string | null>(null);
  const [inputError, setInputError] = useState<string | null>(null);

  const {
    data: pages,
    loading: loading,
    refetch,
  } = useFetch<GetPageResponse>(`${API_URL.Pages}${websiteData?.id}`, {
    autoFetch: false,
  });

  const sortedPages = useMemo(() => {
    if (!pages?.data) return [];

    return [...pages.data].sort((a, b) => {
      if (a.path === "/") return -1;
      if (b.path === "/") return 1;
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    });
  }, [pages?.data]);

  const { loading: isCreatingPage, execute: createPage } = usePost<
    CreatePageResponse,
    CreatePagePayload
  >(API_URL.CreatePage, {
    onSuccess: (data) => {
      router.push(`${data.data.path}/edit`);
    },
    onError: (errorMessage) => {
      setError(errorMessage);
    },
  });

  const { loading: isDeletingPage, execute: deletePage } = useDelete<
    { message: string },
    void
  >(`${API_URL.Page}/${pageToDelete || ""}`, {
    onSuccess: () => {
      refetch();
    },
    onError: (errorMessage) => {
      toast.error(errorMessage);
      alert("خطا در حذف صفحه");
    },
  });

  useEffect(() => {
    if (websiteData?.id) {
      refetch();
    }
  }, [websiteData, refetch]);

  useEffect(() => {
    const handlePublishComplete = () => {
      if (websiteData?.id) {
        refetch();
      }
    };

    window.addEventListener("publish-complete", handlePublishComplete);

    return () => {
      window.removeEventListener("publish-complete", handlePublishComplete);
    };
  }, [websiteData, refetch]);

  useEffect(() => {
    if (pages?.data && currentPath) {
      const activePage = pages.data.find((p) => p.path === currentPath);
      if (activePage) {
        setActivePage(activePage.id, activePage.path);
      } else {
        setActivePage(null, null);
      }
    }
  }, [pages?.data, currentPath, setActivePage]);

  const isEnglishInput = (text: string) => {
    const englishOnlyRegex = /^[a-zA-Z0-9-_]+$/;
    return englishOnlyRegex.test(text.replace(/\s/g, "-"));
  };

  const handleCreatePage = async () => {
    if (!newPageName.trim()) {
      setError("Page name cannot be empty");
      return;
    }

    if (!isEnglishInput(newPageName)) {
      setError("لطفاً فقط از حروف انگلیسی استفاده کنید");
      return;
    }

    let pagePath = newPageName.trim().replace(/\s+/g, "-").toLowerCase();
    if (!pagePath.startsWith("/")) {
      pagePath = `/${pagePath}`;
    }

    const websiteId = websiteData?.id;
    if (!websiteId) {
      toast.error("Missing websiteId from website data");
      setError("خطا در دسترسی به اطلاعات وبسایت");
      return;
    }

    startLoading();
    await createPage({
      path: pagePath,
      content: {},
      websiteId,
    });

    setNewPageName("");
  };

  const handleDeletePage = async (
    page: { id: string; path: string },
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    e.stopPropagation();
    setPageToDelete(page.id);
    setShowDeleteModal(true);
  };

  const confirmDeletePage = async () => {
    if (!pageToDelete) return;

    try {
      const websiteId = websiteData?.id;
      const tenantId = websiteData?.tenantId;

      if (!websiteId || !tenantId) {
        toast.error("Missing websiteId or tenantId from website data");
        setError("خطا در دسترسی به اطلاعات وبسایت");
        return;
      }

      await deletePage();
    } finally {
      setShowDeleteModal(false);
      setPageToDelete(null);
    }
  };

  const handlePageLinkClick = (pageId: string, pagePath: string) => {
    startLoading();
    setActivePage(pageId, pagePath);
  };

  return (
    <div className="w-full h-full flex flex-col p-2">
      <h3 className="text-primary-600 font-sans text-sm font-light mb-3 border-b border-neutral-600 pb-2">
        صفحات سایت
      </h3>

      <CreatePageForm
        newPageName={newPageName}
        setNewPageName={setNewPageName}
        error={error}
        inputError={inputError}
        setInputError={setInputError}
        isCreatingPage={isCreatingPage}
        handleCreatePage={handleCreatePage}
        isEnglishInput={isEnglishInput}
      />

      <PageList
        loading={loading}
        sortedPages={sortedPages}
        currentPath={currentPath}
        isDeletingPage={isDeletingPage}
        handleDeletePage={handleDeletePage}
        handlePageLinkClick={handlePageLinkClick}
      />

      <DeletePageModal
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
        confirmDeletePage={confirmDeletePage}
      />
    </div>
  );
};

export default PageSelection;
