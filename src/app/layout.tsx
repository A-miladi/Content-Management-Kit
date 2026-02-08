import Toast from "@/components/ui/Toast";
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Suspense } from "react";

const iranSans = localFont({
  src: [
    {
      path: "../../public/assets/fonts/IranSans/IRANSansXFaNum-Regular.ttf",
      weight: "400",
    },
    {
      path: "../../public/assets/fonts/IranSans/IRANSansXFaNum-Medium.ttf",
      weight: "500",
    },
    {
      path: "../../public/assets/fonts/IranSans/IRANSansXFaNum-Bold.ttf",
      weight: "700",
    },
  ],
  variable: "--font-iranSans",
});

const morabba = localFont({
  src: [
    {
      path: "../../public/assets/fonts/Morabba/Morabba-Medium.ttf",
      weight: "500",
    },
    {
      path: "../../public/assets/fonts/Morabba/Morabba-Bold.ttf",
      weight: "700",
    },
  ],
  variable: "--font-morabba",
});

export const metadata: Metadata = {
  title: "MISAN CMS",
  description: "هوشمند پرداز میسان",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${iranSans.variable} ${morabba.variable}`}
    >
      <body>
        <Suspense>
          <Toast />
          {children}
        </Suspense>
      </body>
    </html>
  );
}
