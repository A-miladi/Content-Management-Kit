"use client";

import { PUBLISH_EVENT } from "@/components/Editor/ViewportControls";
import config from "@/config/puck.config";
import { API_URL } from "@/constants/api";
import usePut from "@/hooks/usePut";
import { ICreateWebsiteResponse } from "@/services/website";
import { useNavigationStore } from "@/store/navigationStore";
import type { Data } from "@measured/puck";
import { Puck, usePuck } from "@measured/puck";
import dynamic from "next/dynamic";
import {
  memo,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import toast from "react-hot-toast";

const EditorSidebar = dynamic(
  () => import("@/components/Editor/EditorSidebar"),
  { ssr: false }
);
const LoadingOverlay = dynamic(
  () => import("@/components/Editor/LoadingOverlay"),
  { ssr: false }
);
const PageSelection = dynamic(
  () => import("@/components/Editor/PageSelection"),
  { ssr: false }
);
const ViewportControls = dynamic(
  () => import("@/components/Editor/ViewportControls"),
  { ssr: false }
);

const PreviewWrapper = memo(() => {
  const { appState } = usePuck();
  const currentWidth = appState.ui.viewports.current.width;

  return (
    <div className="w-full h-full flex justify-center font-sans">
      <div
        style={{
          width: currentWidth,
          transformOrigin: "top center",
          transition: "transform 0.2s ease-in-out",
          background: "white",
        }}
      >
        <Puck.Preview />
      </div>
    </div>
  );
});
PreviewWrapper.displayName = "PreviewWrapper";

interface UpdatePageResponse {
  status: number;
  message: string;
  data: {
    path: string;
  };
}

interface UpdatePagePayload {
  path: string;
  content: Record<string, unknown>;
  websiteId: string;
}

export function Client({
  path,
  data,
  websiteData,
}: {
  path: string;
  data: Partial<Data>;
  websiteData?: ICreateWebsiteResponse;
}) {
  const [currentData, setCurrentData] = useState<Data | null>(null);

  const { isLoading, startLoading, endLoading, activePageId } =
    useNavigationStore();

  // Add effect to end loading when path changes or component mounts
  useEffect(() => {
    endLoading();
  }, [path, endLoading, data]);

  const { execute: updatePage } = usePut<UpdatePageResponse, UpdatePagePayload>(
    `${API_URL.Page}/${activePageId || ""}`,
    {
      onSuccess: () => {
        toast.success("تغییرات با موفقیت ذخیره شد");
      },
      onError: () => {
        toast.error("خطا در ذخیره‌سازی تغییرات");
      },
    }
  );

  const handlePublish = useCallback(
    async (dataToPublish: Data) => {
      try {
        startLoading();
        const websiteId = websiteData?.id;

        if (!websiteId || !activePageId) {
          toast.error("خطا: اطلاعات صفحه فعال برای ذخیره سازی یافت نشد.");
          endLoading();
          return;
        }

        await updatePage({
          path,
          content: dataToPublish,
          websiteId,
        });

        window.dispatchEvent(new CustomEvent("publish-complete"));
      } catch (error) {
        toast.error(error);
        window.dispatchEvent(new CustomEvent("publish-complete"));
      } finally {
        endLoading();
      }
    },
    [path, startLoading, endLoading, websiteData, updatePage, activePageId]
  );

  useEffect(() => {
    const publishHandler = () => {
      if (currentData) {
        handlePublish(currentData);
      } else {
        window.dispatchEvent(new CustomEvent("publish-complete"));
      }
    };

    window.addEventListener(PUBLISH_EVENT, publishHandler);

    return () => {
      window.removeEventListener(PUBLISH_EVENT, publishHandler);
    };
  }, [currentData, handlePublish]);

  const handleDataChange = useCallback((newData: Data) => {
    setCurrentData(newData);
  }, []);

  const overrides = useMemo(
    () => ({
      componentItem: ({ children }: { children: ReactNode }) => (
        <div className="p-0.5 w-full font-sans border border-neutral-600 bg-gray-600 hover:bg-gray-500 hover:border-primary-600 rounded-md transition-colors text-center">
          {children}
        </div>
      ),
      components: ({ children }: { children: ReactNode }) => (
        <div className="font-sans text-primary-900 font-xs">{children}</div>
      ),
    }),
    []
  );

  return (
    <>
      <LoadingOverlay isLoading={isLoading} />
      <Puck
        config={config}
        data={data}
        onChange={handleDataChange}
        overrides={overrides}
      >
        <div className="h-screen flex flex-col bg-state-300 px-2 py-2 relative">
          <ViewportControls path={path} />
          <div className="flex flex-1 gap-2 overflow-hidden">
            <aside className="w-[220px] h-full overflow-hidden">
              <EditorSidebar />
            </aside>
            <div className="flex-1 overflow-auto">
              <PreviewWrapper />
            </div>
            <section className="w-[180px] h-full bg-state-100 rounded-sm border border-neutral-700">
              <PageSelection currentPath={path} websiteData={websiteData} />
            </section>
          </div>
        </div>
      </Puck>
    </>
  );
}
