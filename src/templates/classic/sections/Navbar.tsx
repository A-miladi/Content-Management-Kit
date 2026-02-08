"use client";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import BurgerMenu from "@/components/ui/Icons/BurgerMenu";
import Search from "@/components/ui/Icons/Search";
import Shop from "@/components/ui/Icons/Shop";
import useOutsideClick from "@/hooks/useOutsideClick";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { SearchInput } from "@/templates/classic/components/searchInput";
import Image from "next/image";
import { useRef, useState } from "react";
import BurgerIcon from "../assets/icons/burgerIcon.svg";
import UserIcon from "../assets/icons/user.svg";
import S24 from "../assets/images/S24.png";
import MainMenu from "@/components/MainMenu";
import MegaMenu from "@/components/MegaMenu";
import { colors } from "@/store/settings";
import Basket from "@/components/Basket";
import UserProfile from "@/components";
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
const basketData = [
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: S24,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: S24,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: S24,
    price: "65,000.000",
  },
  {
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    description: "ظرفیت 256 گیگابایت رم 12 گیگابایت ",
    color: "#BDB6B0",
    colorName: "طلایی",
    image: S24,
    price: "65,000.000",
  },
];
export default function Navbar() {
  const { webInfo } = useWebInfoStore();
  const [isMegaMenu, setIsMegaMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showBasket, setShowBasket] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [searchBar, setSearchBar] = useState(false);
  const Ref = useRef<HTMLDivElement>(null!);
  const RefBasket = useRef<HTMLDivElement>(null!);
  const RefProfile = useRef<HTMLDivElement>(null!);
  useOutsideClick(Ref, () => {
    setShowMenu(false);
    setSearchBar(false);
  });
  useOutsideClick(RefProfile, () => {
    setShowProfile(false);
  });
  useOutsideClick(RefBasket, () => {
    setShowBasket(false);
  });

  return (
    <header className="lg:pt-6 max-w-[1225px] w-full lg:w-[90%] flex items-center justify-center top-0 md:static sticky z-40">
      <nav
        ref={Ref}
        className={`fixed top-0 right-0 w-[80%] z-50 h-full shadow-lg transform transition-transform duration-300 ${
          showMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {showMenu && <MainMenu onClose={() => setShowMenu(false)} />}
      </nav>
      {showMenu && (
        <div className="md:hidden w-full h-screen bg-black bg-opacity-20 backdrop-blur-sm absolute top-0 left-0 z-10" />
      )}

      <nav
        style={{ backgroundColor: colors.primary }}
        className="flex w-full h-12 md:h-16 gap-4 justify-between items-center lg:rounded-2xl px-3 flex-1"
      >
        <button onClick={() => setShowMenu(true)} className="w-1/4 md:hidden">
          <Image src={BurgerIcon} width={24} height={24} alt="Menu" />
        </button>
        <Image
          width={20}
          height={20}
          src={webInfo.logo}
          alt="logo"
          className="h-2/3 bg-white max-lg:text-2xs w-12 object-cover lg:w-12 rounded-lg text-black items-center justify-center flex"
        />

        <ul className="w-3/4 max-md:hidden h-full flex items-center justify-start text-sm font-medium text-white gap-8">
          <li
            onClick={() => setIsMegaMenu(true)}
            onMouseLeave={() => setTimeout(() => setIsMegaMenu(false), 200)}
            className="flex items-center justify-center h-full gap-1 cursor-pointer relative"
          >
            <BurgerMenu color="white" size={24} />
            <p>دسته بندی محصولات</p>

            {isMegaMenu && (
              <MegaMenu
                menuItem={mockData}
                setIsMegaMenu={setIsMegaMenu}
                className="md:top-full md:absolute lg:top-full md:shadow-lg"
              />
            )}
          </li>

          <li className="cursor-pointer text-xs lg:text-sm">صفحه اصلی</li>
          <li className="cursor-pointer text-xs lg:text-sm">بلاگ</li>
          <li className="cursor-pointer text-xs lg:text-sm">درباره ما</li>
          <li className="cursor-pointer text-xs lg:text-sm">تماس با ما</li>
        </ul>
        <div className="w-1/4 h-full flex items-center justify-end gap-2">
          <button onClick={() => setSearchBar(true)}>
            <Search color="white" size={20} />
          </button>
          {searchBar && (
            <SearchInput ref={Ref} onClick={() => setSearchBar(false)} />
          )}

          <div className="w-[1px] h-3 bg-white" />
          <button
            className="relative md:flex items-center justify-center"
            onClick={() => setShowBasket(true)}
          >
            <div className="absolute pt-0.5 rounded-full text-center text-2xs text-white font-extrabold -top-1.5 -right-1.5 w-4 h-4 overflow-hidden bg-red-600  flex items-center justify-center">
              {basketData.length}
            </div>
            <Shop color="white" size={22} />
            {showBasket && (
              <div
                ref={RefBasket}
                className="hidden absolute bg-white shadow-lg md:flex flex-col overflow-hidden max-md:w-full rounded-lg md:mt-6 top-full z-40 max-lg:left-0"
              >
                <div className="bg-[#F6F8F9] w-full px-2 py-3 flex justify-between items-center">
                  <div className="w-1/2 flex items-center justify-start text-xs font-normal gap-2">
                    <p>سبد خرید شما</p>
                    <p className="text-[#6D6D6D] text-2xs">
                    
                      {`${basketData.length} عدد کالا`}
                    </p>
                  </div>
                  <div className="w-1/2 flex items-center justify-end gap-2">
                    <p className="text-xs font-normal">مشاهده ‌سبد خرید</p>
                    <ArrowDown color="black" className="rotate-90" />
                  </div>
                </div>
                <div className="max-h-64 flex flex-wrap overflow-y-auto">
                  {basketData.map((i, idx) => (
                    <Basket
                      key={idx}
                      title={i.title}
                      description={i.description}
                      color={i.color}
                      colorName={i.colorName}
                      image={i.image}
                      price={i.price}
                    />
                  ))}
                </div>

                <div className="w-full flex items-center justify-center h-14 bg-neutral-50">
                  <button
                    style={{ backgroundColor: colors.primary }}
                    className="w-[90%] h-10 rounded-lg flex items-center justify-center text-white"
                  >
                    تسویه حساب
                  </button>
                </div>
              </div>
            )}
          </button>
          {showBasket && (
            <div
              ref={RefBasket}
              className="md:hidden absolute shadow-lg bg-white flex flex-wrap overflow-y-auto max-md:w-full py-1 md:mt-6 top-full z-40 max-lg:left-0"
            >
              <div className="bg-[#F6F8F9] w-full px-2 py-3 flex justify-between items-center">
                <div className="w-1/2 flex items-center justify-start text-xs font-normal gap-2">
                  <p>سبد خرید شما</p>
                  <p className="text-[#6D6D6D] text-2xs">
              
                    {`${basketData.length} عدد کالا`}
                  </p>
                </div>
                <div className="w-1/2 flex items-center justify-end gap-2">
                  <p className="text-xs font-normal">مشاهده ‌سبد خرید</p>
                  <ArrowDown color="black" className="rotate-90" />
                </div>
              </div>
              <div className="max-h-64 flex flex-wrap overflow-y-auto">
                {basketData.map((i, idx) => (
                  <Basket
                    key={idx}
                    title={i.title}
                    description={i.description}
                    color={i.color}
                    colorName={i.colorName}
                    image={i.image}
                    price={i.price}
                  />
                ))}
              </div>

              <div className="w-full flex items-center justify-center h-14 bg-neutral-50">
                <button
                  style={{ backgroundColor: colors.primary }}
                  className="w-[90%] h-10 rounded-lg flex items-center justify-center text-white"
                >
                  تسویه حساب
                </button>
              </div>
            </div>
          )}

          <div className="w-[1px] h-3 bg-white lg:hidden" />
          <button
            onClick={() => setShowProfile(!showProfile)}
            className="md:flex h-2/3 items-center md:relative justify-center text-white font-bold text-xs gap-1.5 lg:border-2 bg-transparent rounded-lg lg:py-4 lg:px-2 md:px-1"
          >
            <Image src={UserIcon} width={20} height={20} alt="Menu" />
            <p className="max-lg:hidden">ورود | ثبت نام</p>
            {showProfile && (
              <div
                ref={RefProfile}
                className="absolute top-full left-0 md::left-0 z-40 max-md:w-full"
              >
                <UserProfile
                  onClose={() => setShowProfile(false)}
                  className="static"
                />
              </div>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
