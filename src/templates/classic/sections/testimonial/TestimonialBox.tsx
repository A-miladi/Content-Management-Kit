import Calender from "@/components/ui/Icons/Calender";
import Profile from "@/components/ui/Icons/Profile";
import { colors } from "@/store/settings";
import { FC } from "react";

interface ITestimonialBoxProps {
  title: string;
  description: string;
}
const TestimonialBox: FC<ITestimonialBoxProps> = ({ title, description }) => {
  return (
    <div className="w-full h-[222px] flex items-center justify-center relative">
      <div className="w-full h-[93%] flex items-start px-4 justify-between pt-10 pb-4 flex-col bg-[#F6F8F9] rounded-2xl absolute z-20 overflow-hidden">
        <h2 className="text-lg font-medium">{title}</h2>
        <p className="text-[#4F4F4F] w-full text-lg text-right">
          {description}
        </p>
        <div className="flex w-full items-center justify-start gap-2">
          <Calender size={22} />
          <p className="text-sm text-[#888888]">۱ دی ۱۴۰۳</p>
        </div>
      </div>
      <div
        className="w-1/2 h-8 absolute z-10 bottom-0 right-0 rounded-b-2xl"
        style={{ backgroundColor: colors.primary }}
      />
      <div
        style={{ borderColor: colors.primary }}
        className="w-16 h-16 rounded-full border-2 absolute z-20 bg-white -top-6 right-5 flex items-center justify-center"
      >
        <Profile color={colors.primary} size={24} />
      </div>
    </div>
  );
};

export default TestimonialBox;
