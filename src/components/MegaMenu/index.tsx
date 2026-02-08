"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { Children, ICategoryItem } from "@/services/navCategory";
import { colors } from "@/store/settings";
import { cn } from "@/utils";
import { Dispatch, FC, SetStateAction, useState } from "react";

interface IMegaMenuData {
  menuItem: ICategoryItem[];
  setIsMegaMenu: Dispatch<SetStateAction<boolean>>;
  className?: string;
}

const MegaMenu: FC<IMegaMenuData> = ({
  menuItem,
  setIsMegaMenu,
  className,
}) => {
  const [activeMenu, setActiveMenu] = useState<string>("");
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  const handleMouseEnter = (id: string) => {
    setActiveMenu(id);
  };

  const handleMobileToggle = (id: string) => {
    setOpenSubMenu((prev) => (prev === id ? null : id));
  };

  const renderChildren = (children: Children[]) => {
    return (
      <ul className="w-full lg:w-32 flex flex-col gap-3 lg:gap-0 my-3 items-start ">
        {children.map((child) => (
          <li
            key={child.id}
            className={`hover:text-[--hover-color] lg:py-2 cursor-pointer text-[#6D6D6D] text-xs md:text-sm font-normal text-right flex flex-col`}
            style={{ ["--hover-color" as string]: colors.secondary }}
          >
            {child.name}
            {child.children &&
              child.children.length > 0 &&
              renderChildren(child.children)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      onMouseLeave={() => setIsMegaMenu(false)}
      className={cn(
        " lg:absolute lg:top-10 right-0 lg:p-4 rounded-b-xl flex bg-white ",
        className
      )}
    >
      <ul
        dir="ltr"
        className={`flex flex-col items-center justify-start w-full lg:w-[280px] px-4 lg:px-6 lg:overflow-y-scroll`}
      >
        {menuItem.map(({ id, name, children }) => (
          <li
            dir="rtl"
            key={id}
            onMouseEnter={() => handleMouseEnter(id)}
            onClick={() => handleMobileToggle(id)}
            style={{ ["--hover-color" as string]: colors.backgroundOpacity }}
            className="w-full md:px-2 py-4 md:py-2 flex max-md:flex-col justify-between items-center  text-black font-normal text-lg lg:hover:bg-[--hover-color] cursor-pointer rounded-lg"
          >
            <div className="flex w-full justify-between items-center ">
              <p className=" text-right max-md:text-xs ">{name}</p>
              <div
                className={`max-md:transition-transform ${openSubMenu === id ? "rotate-90" : "-rotate-90"} md:rotate-0 `}
              >
                <ArrowDown color="black" className="rotate-90" />
              </div>
            </div>

            {openSubMenu === id && (
              <ul className="w-full  lg:p-2 lg:mt-2 mt-3 rounded-md md:hidden">
                {children?.map((subChildren) => (
                  <li
                    key={subChildren.id}
                    style={{ borderColor: colors.primary }}
                    className=" lg:py-2 cursor-pointer text-xs md:text-sm font-normal text-right border-r px-2 "
                  >
                    {subChildren.name}
                    {subChildren.children &&
                      subChildren.children.length > 0 &&
                      renderChildren(subChildren.children)}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>

      {activeMenu && (
        <div
          dir="ltr"
          style={{ borderColor: colors.primary }}
          className="hidden md:flex h-full flex-col items-end justify-start text-black px-6 overflow-y-scroll border-r-2"
        >
          <div
            style={{ color: colors.secondary }}
            dir="rtl"
            className="flex items-center gap-2  "
          >
            <p className="font-semibold text-base gap-1 flex ">
              {menuItem.find((item) => item.id === activeMenu)?.name}
            </p>
            <ArrowDown color="currentColor" size={20} className=" rotate-90" />
          </div>
          <ul dir="rtl" className="flex w-[400px] flex-wrap ">
            {menuItem
              .find((item) => item.id === activeMenu)
              ?.children?.map((subItem) => (
                <li
                  key={subItem.id}
                  className=" mt-8 flex-col  flex items-start  cursor-pointer text-[#000] text-sm font-semibold"
                >
                  {subItem.name}
                  {subItem.children &&
                    subItem.children.length > 0 &&
                    renderChildren(subItem.children)}
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MegaMenu;
