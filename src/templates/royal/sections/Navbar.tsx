"use client";
import BurgerMenu from "@/components/ui/Icons/BurgerMenu";
import Image from "next/image";
import logo from "../assets/image/Royal.png";
import NavMenuItem from "../components/NavMenuItem";
import NavSearchbar from "../components/NavSearchbar";
import NavTopButtons from "../components/NavTopButtons";
import Button from "@/components/ui/Button";
import { useState } from "react";
import MainMenu from "@/components/MainMenu";
import { colors } from "@/store/settings";

export default function Navbar() {
  const [isShowMenu, setIsShowMenu] = useState(false);
  return (
    <nav
      style={{ backgroundColor: colors.backgroundColor }}
      className="bg-white fixed top-0 w-full z-50"
    >
      <div className="w-full max-w-[1225px] m-auto px-5 xl:px-0  flex justify-between py-4 lg:py-6 relative  ">
        <div className="flex items-center gap-8">
          <div className="w-[143px] h-full flex justify-center items-center gap-4 lg:gap-0">
            <Button
              onClick={() => setIsShowMenu(true)}
              className="bg-transparent"
            >
              <BurgerMenu
                color={colors.textColor}
                size={24}
                className=" lg:hidden"
              />
            </Button>
            {isShowMenu && <MainMenu onClose={() => setIsShowMenu(false)} />}
            <Image
              alt=""
              width={800}
              height={800}
              src={logo}
              className="w-[53px] lg:w-[105px]"
            />
          </div>
          <NavSearchbar />
        </div>
        <NavTopButtons />
      </div>
      <NavMenuItem />
    </nav>
  );
}
