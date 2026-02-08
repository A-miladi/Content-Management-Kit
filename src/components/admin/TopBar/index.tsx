"use client";
import Button from "@/components/ui/Button";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import MobileMenuItem from "./components/MobileMenuItem";
import TopBarMenuItem from "./components/TopBarMenuItem";
import TopBarUserProfile from "./components/TopBarUserProfile";
import TopBarWallet from "./components/Wallet";
const ChartSquare = dynamic(() => import("@/components/ui/Icons/ChartSquare"));
const Edit = dynamic(() => import("@/components/ui/Icons/Edit"));
const Home = dynamic(() => import("@/components/ui/Icons/Home"));
const Media = dynamic(() => import("@/components/ui/Icons/Media"));
const Pages = dynamic(() => import("@/components/ui/Icons/Pages"));
const Product = dynamic(() => import("@/components/ui/Icons/Product"));
const SettingSquare = dynamic(
  () => import("@/components/ui/Icons/SettingSquare")
);
const SettingTopBar = dynamic(
  () => import("@/components/ui/Icons/SettingTopBar")
);

const menuItem = [
  {
    title: "پیشخوان",
    icon: <Home size={20} color="currentColor" />,
    link: "/dashboard",
  },
  {
    title: "برگه‌‌ها",
    icon: <Pages size={20} color="currentColor" />,
    link: "/dashboard/pages",
    subItem: [
      { title: "test1", link: "" },
      { title: "test2", link: "" },
      { title: "test3", link: "" },
    ],
  },
  {
    title: "نوشته‌ها",
    icon: <Edit size={20} color="currentColor" />,
    link: "/dashboard/blog",
    subItem: [
      { title: "ساخت بلاگ", link: "/dashboard/blog/add-blog" },
      { title: "لیست بلاگ ها", link: "/dashboard/blog/blog-list" },
    ],
  },
  {
    title: "محصولات",
    icon: <Product size={20} color="currentColor" />,
    link: "/dashboard/product",
    subItem: [
      { title: "افزودن محصول", link: "/dashboard/product/add-product" },
      { title: "محصولات", link: "/dashboard/products" },
      { title: "لیست سفارشات", link: "/dashboard/orders" },
      { title: "تنظیمات پرداخت", link: "/dashboard/payment-settings" },
    ],
  },
  {
    title: "گالری",
    icon: <Media size={20} color="currentColor" />,
    link: "/dashboard/gallery",
  },
  {
    title: "بازاریابی",
    icon: <ChartSquare size={20} color="currentColor" />,
    link: "",
  },
  {
    title: "امکانات",
    icon: <SettingSquare size={20} color="currentColor" />,
    link: "",
  },
  {
    title: "تنظیمات",
    icon: <SettingTopBar size={20} color="currentColor" />,
    link: "",
  },
];

function TopBar() {
  const router = useRouter();
  return (
    <div className="bg-neutral-50 sticky top-0 z-50 w-full shadow-md px-5 py-3 rounded-b-2xl flex justify-between  lg:gap-2">
      <TopBarMenuItem data={menuItem} />
      <MobileMenuItem />
      <div className="flex items-center gap-3 xl:gap-5">
        <Button
          className="hidden lg:flex bg-primary-700 text-white font-medium lg:text-sm xl:text-base px-[25px] py-[6.5px] rounded-lg"
          onClick={() => {
            router.push("/edit");
          }}
        >
          ویرایشگر
        </Button>
        <TopBarWallet />
        <TopBarUserProfile />
      </div>
    </div>
  );
}

export default TopBar;
