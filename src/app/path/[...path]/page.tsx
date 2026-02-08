import { GetPageByPathResponse } from "@/services/page";
import "@measured/puck/puck.css";
import { Metadata } from "next";
import { getPageData, getWebsiteData } from "./actions";
import { Client } from "./client";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>;
}): Promise<Metadata> {
  const { path = [] } = await params;
  const mainPath = "/" + (path.join("/") || "");
  const websiteData = await getWebsiteData();

  return {
    title: `${websiteData?.name || "Misan"}: ${mainPath === "//" ? "/" : mainPath}`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ path: string[] }>;
}) {
  const { path = [] } = await params;
  let mainPath = "/" + path.join("/");
  if (mainPath === "//") {
    mainPath = "/";
  }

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

  return (
    <Client
      path={mainPath}
      data={{
        root: pageData.data.content.root,
        content: pageData.data.content.content,
      }}
			
      websiteData={websiteData}
    />
  );
}

export const dynamic = "force-dynamic";
