import Image from "next/image";
import React, { FC } from "react";
import LocationIcon from "../assets/icons/location.svg";
import PhoneIcon from "../assets/icons/Phone.svg";
import Instagram from "../assets/icons/instagram.svg";
import Twitter from "../assets/icons/twitter.svg";
import Telegram from "../assets/icons/telegram.svg";
import Linkedin from "../assets/icons/linkedin.svg";
import Etehadieh from "../assets/images/majazi.png";
import Enemad from "../assets/images/enemad.png";
import { colors } from "@/store/settings";

const pages = [
  { label: "محصولات" },
  { label: "مقالات ما" },
  { label: "پرفروش ها" },
  { label: "جدید ترین ها" },
];
const contact = [
  {
    address: {
      label: "لورم ایپسـوم متـن ساختگی با تولیـد سادگی نامفهـوم  صنعـت ",
      icon: LocationIcon,
    },
    phone: [
      { label: "(واحد فروش)", phone: "021-12346789", icon: PhoneIcon },
      {
        label: "(واحد خدمات پس از فروش)",
        phone: "021-12345678",
        icon: PhoneIcon,
      },
    ],
    social: [
      { icons: Instagram },
      { icons: Twitter },
      { icons: Telegram },
      { icons: Linkedin },
    ],
  },
];
const Footer: FC = () => {
  return (
    <footer
      className="md:clipPath clipPathPhone flex items-end w-full pt-10 text-white text-center mt-20 overflow-hidden"
      style={{ backgroundColor: colors.backgroundOpacity }}
    >
      <div
        className="md:clipPath clipPathPhone max-md:pb-20 bg-gradient-to-t flex pt-10 md:pt-24 px-4 md:px-20 w-full h-[97%] md:h-[90%] flex-col items-center justify-between pb-8"
        style={{ backgroundColor: colors.primary }}
      >
        <div className="flex justify-between mb-2 max-md:flex-col max-w-[1225px]">
          <div className="flex flex-col md:w-1/4 items-start gap-2 py-4">
            <h1 className="text-lg lg:text-2xl font-bold">خانه مد ژوپین</h1>
            <p className="text-right text-xs lg:text-lg font-normal">
              ژوپین مجموعه‌ای است که زیبایـی و مد را با کیفیـت ترکیب می‌کند.از
              طراحی‌های مدرن گرفته تا لباس‌های کلاسیک، ما برای هر سلیقـه‌ای
              پیشنهاد ویژه‌ای داریم. استایل شما با ما به بهترین نسخه‌اش تبدیل
              می‌شود.
            </p>
          </div>
          <div className="py-4 gap-2 flex flex-col items-start md:mx-4">
            <h1 className="text-sm lg:text-xl font-bold text-right">
              دسترسی آسان
            </h1>
            {pages?.map((i, idx) => (
              <li key={idx} className="text-xs lg:text-sm font-normal">
                {i.label}
              </li>
            ))}
          </div>
          {contact.map((i, idx) => (
            <div key={idx} className="flex flex-col py-4 items-start gap-3">
              <h1 className="text-sm ;g:text-xl font-bold">تماس با ما</h1>
              <div className="flex md:w-3/4 gap-2 items-start justify-start">
                <Image
                  src={i.address.icon}
                  alt=""
                  width={16}
                  height={16}
                  className="md:pt-1"
                />
                <p className="text-right lg:text-sm text-xs">
                  {i.address.label}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {i.phone.map((item, id) => (
                  <div key={id} className="flex gap-1">
                    <Image src={item.icon} alt="" width={16} height={16} />
                    <p className="lg:text-sm text-xs">{item.phone}</p>
                    <p className="lg:text-sm text-xs"> {item.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-2 flex-row">
                {i.social.map((icons, index) => (
                  <button
                    key={index}
                    className="bg-white w-7 h-7 rounded-md flex items-center justify-center"
                  >
                    <Image src={icons.icons} alt="" width={15} height={15} />
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="flex flex-col gap-2 items-start justify-start py-4">
            <h1 className="text-lg md:text-xl font-bold">
              اعتماد شما افتخار ماست
            </h1>
            <div className="flex gap-2">
              <Image src={Enemad} width={90} height={90} alt="Classic" />
              <Image src={Etehadieh} width={90} height={90} alt="Classic" />
            </div>
          </div>
        </div>
        <div className="w-full max-w-[1225px] h-10 md:h-12 bg-white rounded-lg text-[#0D66BD] flex items-center justify-center text-2xs md:text-sm font-bold">
          کلیه حقوق این سایت متعلق به خانه مد ژوپین می‌باشد Copyright 1403
        </div>
      </div>
    </footer>
  );
};

export default Footer;
