"use client";
import Button from "@/components/ui/Button";
import ArrowLeft from "@/components/ui/Icons/ArrowLeft";
import Image from "next/image";
import product from "../../assets/image/product.jpeg";
import HeroSlider from "../HeroSlider";
import { useState } from "react";
import productOne from "../../assets/image/productOne.jpeg";
import productTwo from "../../assets/image/productTwo.png";
import { colors } from "@/store/settings";

const mockCategory = [
  {
    title: "مراقبت از پوست",
    image: product,
    id: "2",
  },
  {
    title: "لوازم آرایشی",
    image: product,
    id: "4",
  },
  {
    title: "عطر ها",
    image: product,
    id: "3",
  },
  {
    title: "مراقبت از پوست",
    image: product,
    id: "2",
  },
  {
    title: "مراقبت از پوست",
    image: product,
    id: "2",
  },
  {
    title: "لوازم آرایشی",
    image: product,
    id: "4",
  },
  {
    title: "عطر ها",
    image: product,
    id: "3",
  },
  {
    title: "مراقبت از پوست",
    image: product,
    id: "2",
  },
];

const productData = [
  {
    image: productOne,
    title: "تینت لب Miss Swiss ",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000",
    percent: "6",
    categoryId: "4",
  },
  {
    image: productOne,
    title: "تینت لب Miss Swiss ",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685,000 ",
    percent: "3",
    categoryId: "4",
  },
  {
    image: productOne,
    title: "ریمل میبلین",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "4",
  },
  {
    image: productOne,
    title: " 2ریمل میبلین",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "4",
  },
  {
    image: productTwo,
    title: "تینت لب Miss Swiss Pro",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "4",
  },
  {
    image: productOne,
    title: "عطر",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "3",
  },
  {
    image: productTwo,
    title: "ابرسان پوست",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "2",
  },
  {
    image: productOne,
    title: "۲ابرسان پوست",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "2",
  },
  {
    image: productTwo,
    title: "۲ عطر",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "3",
  },
  {
    image: productOne,
    title: "۳ابرسان پوست",
    description:
      "فرمول سبک و آبرسان با عصاره میوه‌های طبیعی، رنگی طبیعی و شاداب به لب و گونه می‌بخشد. بافت ژلی آن به‌راحتی فید می‌شود و جلوه‌ای نرم و مخملی ایجاد می‌کند. ماندگاری طولانی بدون ایجاد خشکی! ",
    price: " 548000 ",
    discount: "685000 ",
    percent: "20",
    categoryId: "2",
  },
];

function HeroCategorySlider() {
  const [selectItem, setSelectItem] = useState("");

  const filteredProducts = selectItem
    ? productData.filter((product) => product.categoryId === selectItem)
    : productData;

  return (
    <div className="w-full bg-[#fffefec7] rounded-[15px] border-[0.5px] border-[#e7e7e76a]  py-4 lg:py-10 flex flex-col items-center gap-6 ">
      <div className="w-full flex justify-start items-start">
        <div className=" lg:bottom-8 pl-2 flex pr-3 lg:pr-10">
          <Button
            style={{ backgroundColor: colors.secondary }}
            className=" rounded-full flex justify-between items-center text-white text-[10px] lg:text-base font-semibold w-[103px] lg:w-[204px] h-[27px] md:h-8 lg:h-[50px]  p-[2px] "
          >
            <p className=" flex-1">مشاهده همه</p>
            <div className="bg-white flex justify-center items-center rounded-full w-[23px] h-[23px] md:w-[30px] md:h-[28px] lg:w-[46px] lg:h-[46px]">
              {<ArrowLeft color="#A20F33" size={18} className=" lg:w-6" />}
            </div>
          </Button>
        </div>
        <div className="w-full overflow-x-auto lg:overflow-x-auto flex justify-start gap-3 pb-2 [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar]:h-[5px] [&::-webkit-scrollbar-track]:bg-gray-100 [&::-webkit-scrollbar-thumb]:bg-[#FFD2D6] [&::-webkit-scrollbar-thumb]:rounded-full">
          {mockCategory.map((item, idx) => (
            <div
              key={idx}
              onClick={() => setSelectItem(item.id)}
              style={{
                backgroundColor:
                  selectItem === item.id ? colors.secondary : "white",
                borderColor: selectItem === item.id ? "white" : "#EF90904D",
                color: selectItem === item.id ? "white" : "black",
              }}
              className={`flex items-center gap-1 p-0.5 border lg:border-2 min-w-[120px] md:min-w-[140px] lg:min-w-[179px] h-[27px] md:h-8 lg:h-[50px] rounded-full `}
            >
              <Image
                alt=""
                width={800}
                height={800}
                src={item?.image}
                className="w-[20px] h-[21px] md:w-[28px] md:h-[26px] lg:w-[46px] lg:h-[44px] rounded-full border-2 border-[#EF90904D]"
              />
              <p className="text-xs lg:text-lg lg:font-bold flex-1">
                {item?.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <HeroSlider data={filteredProducts} />
    </div>
  );
}

export default HeroCategorySlider;
