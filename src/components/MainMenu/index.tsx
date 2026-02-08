import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Close from "@/components/ui/Icons/Close";
import { FC, useState } from "react";
import MegaMenu from "../MegaMenu";
import { colors } from "@/store/settings";

const mockData = [
  {
    id: "1d211d75-f7ef-4df0-8e62-95c2bf253dbc",
    name: "مراقبت از پوست",
    slug: "care",
    parentId: "",
    tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
    children: [
      {
        id: "98f27a23-1e6a-47ea-9863-6b6c7c041f08",
        name: "کرم ها",
        slug: "cream",
        parentId: "1d211d75-f7ef-4df0-8e62-95c2bf253dbc",
        tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
        children: [
          {
            id: "6edc997f-3a32-4083-86f6-db8ba4c3320a",
            name: "بی بی کرم",
            slug: "BB-cream",
            parentId: "98f27a23-1e6a-47ea-9863-6b6c7c041f08",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
          {
            id: "f3c19a7b-0e8a-4c96-9a1b-c888941ba7cf",
            name: "کرم ضد آفتاب",
            slug: "sunscreen-cream",
            parentId: "98f27a23-1e6a-47ea-9863-6b6c7c041f08",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
        ],
      },
      {
        id: "a27bf1b3-4d6b-4efb-a8d1-c7d460de7e1a",
        name: "شامپوها",
        slug: "shampoo",
        parentId: "a27bf1b3-4d6b-4efb-a8d1-c7d460de7e1a",
        tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
        children: [
          {
            id: "8c4cc2c2-d1c1-4c1a-9b0b-5312ae6cbfc3",
            name: "شامپو ضد ریزش",
            slug: "anti-hair-fall-shampoo",
            parentId: "a27bf1b3-4d6b-4efb-a8d1-c7d460de7e1a",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
        ],
      },
    ],
  },
  {
    id: "2a311e85-f8ff-4df1-9e73-96c3cf364edc",
    name: "آرایشی",
    slug: "makeup",
    parentId: "",
    tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
    children: [
      {
        id: "78f47b33-2e6b-48ea-9973-7c7d8d152g19",
        name: "رژ لب ها",
        slug: "lipstick",
        parentId: "2a311e85-f8ff-4df1-9e73-96c3cf364edc",
        tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
        children: [
          {
            id: "1f2c3097-4c43-4093-97f7-dc9bb5d5a334",
            name: "رژ لب مات",
            slug: "matte-lipstick",
            parentId: "78f47b33-2e6b-48ea-9973-7c7d8d152g19",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
          {
            id: "3g4d5e7b-1h2j-4k5l-9m8n-7o6p5q4r3s2t",
            name: "رژ لب براق",
            slug: "glossy-lipstick",
            parentId: "78f47b33-2e6b-48ea-9973-7c7d8d152g19",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
        ],
      },
      {
        id: "9h8g7f6e-5d4c-3b2a-1m0n-7p6o5q4r3s2t",
        name: "ریمل ها",
        slug: "mascara",
        parentId: "2a311e85-f8ff-4df1-9e73-96c3cf364edc",
        tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
        children: [
          {
            id: "5r4q3p2o-1n0m-9l8k-7j6h-5g4f3e2d1c0b",
            name: "ریمل حجم دهنده",
            slug: "volumizing-mascara",
            parentId: "9h8g7f6e-5d4c-3b2a-1m0n-7p6o5q4r3s2t",
            tenantId: "cba55d9b-3268-4ffb-a70a-2a3bdb1c4a97",
          },
        ],
      },
    ],
  },
];

const mockData2 = [
  {
    title: "پرفروش ترین محصولات",
    link: "",
  },
  {
    title: "محصولات تخفیف دار",
    link: "",
  },
  {
    title: "وبلاگ",
    link: "",
  },
  {
    title: "درباره ما",
    link: "",
  },
  {
    title: "تماس با ما",
    link: "",
  },
];

interface IMainMenu {
  onClose: () => void;
}
const MainMenu: FC<IMainMenu> = ({ onClose }) => {
  const [isMegaMenu, setIsMegaMenu] = useState(false);

  return (
    <div className="h-screen bg-white w-full text-black flex flex-col absolute z-50 top-0 right-0">
      <div
      style={{backgroundColor:colors.primary}}
        className={`w-full h-12 flex px-4 items-center justify-between `}
      >
        <p style={{ color: "#000" }} className="text-xs font-normal">
          منو دسترسی
        </p>
        <button onClick={onClose}>
          <Close color="currentColor" size={20} />
        </button>
      </div>

      <li
        onClick={() => setIsMegaMenu(!isMegaMenu)}
        className="text-xs font-normal cursor-pointer text-black w-full flex items-center justify-between py-3 px-4"
      >
        <p> دسته بندی ها</p>
        <ArrowDown color="black" size={20} />
      </li>
      {isMegaMenu && (
        <MegaMenu menuItem={mockData} setIsMegaMenu={setIsMegaMenu} />
      )}
      <div className="w-full h-[1px] bg-neutral-100" />
      {mockData2.map((item, idx) => (
        <li
          key={idx}
          className="text-xs font-normal cursor-pointer text-black w-full py-4 px-4 border-b border-neutral-100 flex items-center justify-start"
        >
          {item.title}
        </li>
      ))}
    </div>
  );
};

export default MainMenu;
