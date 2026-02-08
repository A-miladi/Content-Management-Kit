"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { useRouter } from "next/navigation";
import { FC, ReactNode, useState } from "react";

interface IMenuItemData {
  title: string;
  icon: ReactNode;
  link: string;
  subItem?: { title: string; link: string }[];
}

interface IMenuItemProps {
  data: IMenuItemData[];
}

const TopBarMenuItem: FC<IMenuItemProps> = ({ data }) => {
  const [openSelectedSubMenu, setOpenSelectedSubMenu] = useState<number | null>(
    null
  );
  const [selectedSubItem, setSelectedSubItem] = useState<string | null>(null);
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);
  const router = useRouter();
  const handleSubMenu = (idx: number) => {
    setOpenSelectedSubMenu(openSelectedSubMenu === idx ? null : idx);
  };

  const handleNavigation = (link?: string) => {
    if (link) {
      router.push(link);
    }
  };

  const handleSubItemClick = (title: string, link?: string) => {
    setSelectedSubItem(title);
    handleNavigation(link);
    setOpenSelectedSubMenu(null);
  };

  return (
    <div className="hidden lg:flex lg:gap-3 items-center">
      {data.map((item, idx) => (
        <div key={idx}>
          <div
            className={`flex items-center gap-2 cursor-pointer  text-neutral-950  ${openSelectedSubMenu === idx && " text-primary-700"} ${selectedItemIdx === idx && " text-primary-700"} `}
            onClick={() =>
              item.subItem ? handleSubMenu(idx) : handleNavigation(item.link)
            }
          >
            <div>{item?.icon}</div>
            <p
              onClick={() => setSelectedItemIdx(idx)}
              className={`lg:text-sm font-normal`}
            >
              {item?.title}
            </p>
            {item.subItem && <ArrowDown color="#000" size={20} />}
          </div>

          {item.subItem && (
            <div
              onMouseLeave={() => setOpenSelectedSubMenu(null)}
              className={`absolute left-1/2 top-full -translate-x-1/2 w-[80%] shadow-lg bg-neutral-100 rounded-b-xl shadow-[rgba(1,1,1,0.2)] border-t border-neutral-200 p-4 z-30 flex lg:gap-4 xl:gap-8 transition-all duration-300 ease-in-out ${
                openSelectedSubMenu === idx
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              {item.subItem.map((sub, subIdx) => (
                <p
                  key={subIdx}
                  onClick={() => handleSubItemClick(sub.title, sub.link)}
                  className={`cursor-pointer transition-colors ${
                    selectedSubItem === sub.title
                      ? "text-primary-800 font-normal"
                      : "text-black font-normal"
                  }`}
                >
                  {sub.title}
                </p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TopBarMenuItem;
