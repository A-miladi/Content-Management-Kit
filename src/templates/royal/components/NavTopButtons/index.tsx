"use client";
import BasketModal from "@/components/BasketModal";
import Button from "@/components/ui/Button";
import BasketShopping from "@/components/ui/Icons/BasketShopping";
import Search from "@/components/ui/Icons/Search";
import User from "@/components/ui/Icons/User";
import { colors } from "@/store/settings";
import { useState } from "react";
import image from "../../assets/image/productOne.jpeg";
import UserProfile from "@/components";

const basketData = [
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: image,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: image,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: image,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: image,
    price: "65,000.000",
  },
];

function NavTopButtons() {
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  return (
    <div className="flex justify-between items-center gap-2 ">
      <div className="lg:hidden w-10 h-10 lg:w-[49px] lg:h-[49px] flex justify-center items-center rounded-full bg-[#F4F4F4]">
        <Search color="#000" size={22} />
      </div>

      <div
        onClick={() => setIsBasketOpen(true)}
        className="w-10 h-10 lg:w-[49px] lg:h-[49px] flex justify-center items-center rounded-full bg-[#F4F4F4] relative cursor-pointer "
      >
        <BasketShopping color="#000" size={24} />
        {isBasketOpen && (
          <BasketModal
            onClose={() => setIsBasketOpen(false)}
            basketData={basketData}
          />
        )}
      </div>

      <div className="h-full hidden lg:flex bg-[#F4F4F4] rounded-full p-1 cursor-pointer  ">
        <Button
          onClick={() => setIsUserProfileOpen(true)}
          style={{ backgroundColor: colors.secondary }}
          className={` text-white px-[30px] rounded-full`}
        >
          ورود
        </Button>
        <Button className="bg-transparent text-black px-[30px] rounded-full">
          ثبت نام
        </Button>
      </div>

      {isUserProfileOpen && (
        <UserProfile
          onClose={() => setIsUserProfileOpen(false)}
          className="top-16"
        />
      )}
      <Button
        onClick={() => setIsUserProfileOpen(true)}
        style={{ backgroundColor: colors.secondary }}
        className="lg:hidden w-10 h-10 lg:w-[49px] lg:h-[49px] flex justify-center items-center rounded-full cursor-pointer "
      >
        <User color="#fff" size={22} />
      </Button>
    </div>
  );
}

export default NavTopButtons;
