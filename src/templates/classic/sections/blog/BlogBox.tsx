import React, { FC } from "react";
import Blog1 from "../../assets/images/blog1.png";
import Image, { StaticImageData } from "next/image";
import Calender from "@/components/ui/Icons/Calender";
import { colors } from "@/store/settings";
interface IBlogBoxProps {
  title: string;
  description: string;
  image?: string | StaticImageData;
}
const BlogBox: FC<IBlogBoxProps> = ({ title, description, image }) => {
  return (
    <div className="flex items-center justify-center relative flex-col w-full overflow-hidden">
      <div className="w-full h-[431px] bg-[#FBFBFB] rounded-2xl overflow-hidden flex flex-col">
        <Image src={image ? image : Blog1} alt="Blog" className="h-2/3"  width={800} height={800}/>
        <div className="h-1/3 flex flex-col items-center justify-between pb-6 pt-4 px-3">
          <div className="flex w-full items-center justify-start gap-2">
            <Calender size={22} />
            <p className="text-sm text-[#888888]">۱ دی ۱۴۰۳</p>
          </div>
          <h2 className="text-xl font-bold w-full text-right">{title}</h2>
          <p className="text-sm text-[#505050] text-right">{description}</p>
        </div>
      </div>

      <div
        className="w-[90%] h-2 rounded-b-full"
        style={{ backgroundColor: colors.primary }}
      />
    </div>
  );
};

export default BlogBox;
