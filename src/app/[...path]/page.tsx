import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getPageData, getWebsiteData } from "../path/[...path]/actions";
import { ClientRender } from "./clientRender";
import { GetPageByPathResponse } from "@/services/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}): Promise<Metadata> {
  const { path = [] } = await params;
  const mainPath = `/${path.join("/")}`;

  const websiteData = await getWebsiteData();

  const pageTitle = websiteData?.name
    ? `${websiteData?.name} | ${path}`
    : mainPath;

  if (websiteData?.id) {
    await getPageData(websiteData.id, mainPath);
  }

  return {
    title: pageTitle,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path = [] } = await params;
  const mainPath = `/${path.join("/")}`;

  const websiteData = await getWebsiteData();

  let pageData: GetPageByPathResponse = {
    status: 200,
    message: "",
    data: {
      id: "",
      path: "",
      content: {
        root: { props: {} },
        zones: {},
        content: [],
      },
      createdAt: "",
      updatedAt: "",
      tenantId: "",
      websiteId: "",
    },
  };

  if (websiteData?.id) {
    pageData = await getPageData(websiteData.id, mainPath);
  }

  if (!pageData?.data) {
    return notFound();
  }
  return (
    <ClientRender
      data={{
        root: pageData.data.content.root,
        content: pageData.data.content.content,
      }}
    />
  );
}

export const dynamic = "force-dynamic";
