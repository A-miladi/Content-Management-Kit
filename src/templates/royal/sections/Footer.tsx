import Image from "next/image";
import React, { FC } from "react";
import royalLogo from "../assets/image/Royal.png";
import enemadOne from "../assets/image/enemad-1.png";
import enemadTow from "../assets/image/enemad-2.png";
import Instagram from "../assets/icons/Instagram";
import Telegram from "../assets/icons/Telegram";
import WhatsApp from "../assets/icons/WhatsApp";
import { colors } from "@/store/settings";

const FOOTER: FC = () => {
  const mockFooterIemData = {
    fastAccess: [
      {
        title: "محصولات",
        link: "",
      },
      {
        title: "پرفروش ها",
        link: "",
      },
      {
        title: "جدید ترین ها",
        link: "",
      },
      {
        title: "تخفیف دار ها",
        link: "",
      },
    ],
    aboutUs: [
      {
        title: "تماس با ما",
        link: "",
      },
      {
        title: "سوالات متداول",
        link: "",
      },
      {
        title: "نظرات مشتریان ما",
        link: "",
      },
      {
        title: "قوانین و مقررات",
        link: "",
      },
    ],
    contactUs: [
      {
        title: "02188888888",
        link: "",
      },
      {
        title: "091288888888",
        link: "",
      },
      {
        title: "Info@xxxxxxxxx.Online shop.com",
        link: "",
      },
      {
        title: "تهران، ولیعصر، میدان ونک",
        link: "",
      },
    ],
  };

  const mockSocialIcon = [
    {
      icon: (
        <Instagram
          color={colors.secondary}
          size={38}
          className=" w-[20px] lg:w-[38px]"
        />
      ),
      link: "",
    },
    {
      icon: (
        <Telegram
          color={colors.secondary}
          size={28}
          className=" w-[16px] lg:w-[28px]"
        />
      ),
      link: "",
    },
    {
      icon: (
        <WhatsApp
          color={colors.secondary}
          size={28}
          className=" w-[16px] lg:w-[28px]"
        />
      ),
      link: "",
    },
  ];

  return (
    <footer
      style={{ backgroundColor: colors.backgroundOpacity }}
      className="w-full flex flex-col justify-center items-center px-5 xl:px-0  lg:pt-[68px] lg:pb-[60px] pb-[14px] rounded-t-2xl"
    >
      <div className="max-w-[1225px] w-full flex flex-col lg:items-center items-start">
        <div className="lg:h-[200px] flex lg:flex-row flex-col w-full items-center lg:gap-[80px]">
          <div
            style={{ borderColor: colors.primary }}
            className=" flex flex-col items-start justify-between w-full lg:w-2/6 py-4 lg:py-0 border-b h-full lg:border-none"
          >
            <div className=" w-full flex justify-between items-center ">
              <p
                style={{ color: colors.textColor }}
                className="font-semibold lg:font-bold text-lg lg:text-[24px] text-right"
              >
                درباره فروشگاه
              </p>

              <Image
                alt=""
                src={royalLogo}
                width={800}
                height={800}
                className=" w-[58px] lg:hidden"
              />
            </div>
            <p
              style={{ color: colors.textColor }}
              className="mt-5 text-justify font-normal text-xs leading-5 lg:text-sm xl:text-xl lg:leading-[28.7px]"
            >
              فروشگاه آنلاین رویال با هدف ارائه بهترین محصولات آرایشی و بهداشتی
              برای تمامی سلیقه‌ها ایجاد شده است. از مراقبت از پوست گرفته تا
              لوازم آرایشی حرفه‌ای، تمامی محصولات ما با بالاترین کیفیت و
              استاندارد جهانی انتخاب شده‌اند.
            </p>

            <div className=" lg:hidden flex items-center justify-end w-full gap-2 mt-2">
              {mockSocialIcon.map((item, idx) => (
                <div
                  key={idx}
                  className=" p-1 bg-white w-7 h-7 rounded-full flex items-center justify-center"
                >
                  {item.icon}
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-3/6 h-full flex lg:flex-row flex-col justify-between">
            <div
              style={{ borderColor: colors.primary }}
              className=" flex flex-col justify-between h-full py-4 lg:py-0 border-b lg:border-none"
            >
              <p
                style={{ color: colors.textColor }}
                className=" lg:font-bold lg:text-lg font-medium text-lg text-right "
              >
                دسترسی آسان
              </p>
              <div className="w-full">
                {mockFooterIemData.fastAccess.map((item, idx) => (
                  <li
                    style={{ color: colors.textColor }}
                    className="flex w-full mt-3 lg:py-1 text-xs lg:text-sm font-normal cursor-pointer"
                    key={idx}
                  >
                    {item.title}
                  </li>
                ))}
              </div>
            </div>

            <div
              style={{ borderColor: colors.primary }}
              className=" flex flex-col justify-between h-full  py-4 lg:py-0 border-b lg:border-none"
            >
              <p
                style={{ color: colors.textColor }}
                className=" lg:font-bold lg:text-lg font-medium text-lg text-right "
              >
                درباره ما
              </p>
              <div className="w-full">
                {mockFooterIemData.aboutUs.map((item, idx) => (
                  <li
                    style={{ color: colors.textColor }}
                    className="flex w-full mt-3 py-1 lg:py-1 text-xs lg:text-sm font-normal cursor-pointer"
                    key={idx}
                  >
                    {item.title}
                  </li>
                ))}
              </div>
            </div>

            <div
              style={{ borderColor: colors.primary }}
              className=" flex flex-col justify-between h-full  py-4 lg:py-0 border-b lg:border-none"
            >
              <p
                style={{ color: colors.textColor }}
                className=" lg:font-bold lg:text-lg font-medium text-lg text-right "
              >
                راه های ارتباطی
              </p>
              <div className="w-full">
                {mockFooterIemData.contactUs.map((item, idx) => (
                  <li
                    style={{ color: colors.textColor }}
                    className="flex w-full mt-3 py-1 text-xs lg:text-sm font-normal cursor-pointer"
                    key={idx}
                  >
                    {item.title}
                  </li>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/6 h-full flex flex-col pt-4 lg:pt-0 items-center justify-between ">
            <Image
              alt=""
              src={royalLogo}
              width={800}
              height={800}
              className=" w-[161px] h-20 hidden lg:flex"
            />
            <div className="w-[70px] lg:w-full lg:h-[90px] flex justify-between gap-2">
              <Image
                alt=""
                src={enemadOne}
                width={800}
                height={800}
                className=" w-1/2 h-full p-1 bg-white rounded-md "
              />
              <Image
                alt=""
                src={enemadTow}
                width={800}
                height={800}
                className=" w-1/2  h-full p-1 bg-white rounded-md "
              />
            </div>
          </div>
        </div>

        <line className="bg-[#A10707] opacity-20 mt-10 h-[1px] w-full lg:flex hidden" />
        <div className="w-full flex justify-center lg:justify-between items-center mt-3 lg:mt-10">
          <div className=" hidden lg:flex items-center gap-6">
            {mockSocialIcon.map((item, idx) => (
              <div
                key={idx}
                className=" p-1 bg-white w-[43px] h-[43px] rounded-full flex items-center justify-center"
              >
                {item.icon}
              </div>
            ))}
          </div>
          <div>
            <p
              style={{ color: colors.textColor }}
              className=" text-xs lg:text-base font-normal"
            >
              کلیه حقوق این سایت متعلق به فروشگاه رویال می باشد.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FOOTER;
