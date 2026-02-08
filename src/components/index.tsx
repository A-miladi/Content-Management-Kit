import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Favorite from "@/components/ui/Icons/Favorite";
import LogOut from "@/components/ui/Icons/Logout";
import Order from "@/components/ui/Icons/Order";
import Wallet from "@/components/ui/Icons/Wallet";
import useOutsideClick from "@/hooks/useOutsideClick";
import { colors } from "@/store/settings";
import { cn } from "@/utils";
import { FC, useRef } from "react";

const mockUserProfile = {
  user: {
    name: "محمد منصوری",
    title: "حساب کاربری ",
  },
  profileDetails: [
    {
      title: "کیف پول",
      icon: <Wallet size={22} color="#292D32" />,
    },
    {
      title: "لیست علاقه مندی ها",
      icon: <Favorite size={22} color="#292D32" />,
    },
    {
      title: "سفارش های من",
      icon: <Order size={22} color="#292D32" />,
    },
    {
      title: "خروج از حساب کاربری",
      icon: <LogOut size={22} color="#292D32" />,
    },
  ],
};

interface IUserProfileProps {
  onClose: () => void;
  className?: string;
}
const UserProfile: FC<IUserProfileProps> = ({ onClose, className }) => {
  const Ref = useRef<HTMLDivElement>(null);
  useOutsideClick(Ref as React.RefObject<HTMLElement>, () => {
    onClose();
  });
  return (
    <div
      ref={Ref}
      className={cn(
        "lg:mt-4 absolute left-0 top-12 z-50 md:mt-6 max-md:h-full w-full md:w-72 flex flex-col items-center md:rounded-lg py-2 lg:border border-neutral-100 bg-white shadow-lg",
        className
      )}
    >
      <div className="w-full px-2 py-3 flex justify-between ">
        <div className="w-full flex items-center gap-4">
          <p className="text-right text-sm text-black font-normal">
            {mockUserProfile.user.title}
          </p>
          <p className="text-right text-[#6D6D6D] text-xs font-normal">
            {mockUserProfile.user.title}
          </p>
        </div>
        <ArrowDown color="black" className="rotate-90" />
      </div>
      <div className="w-[90%] h-[1px] bg-neutral-100" />
      {mockUserProfile.profileDetails.map((i, index, array) => (
        <div key={index} className="w-full bg-white">
          <div
            style={{ ["--hover-color" as string]: colors.backgroundOpacity }}
            className="w-full px-2 py-3 flex justify-between hover:bg-[--hover-color]"
          >
            <div className="text-right text-sm text-black font-normal flex gap-2">
              <span>{i.icon}</span>
              <p>{i.title}</p>
            </div>
            <ArrowDown color="black" className="rotate-90" />
          </div>

          {index !== array.length - 1 && (
            <div className="w-[90%] h-[1px] bg-neutral-100" />
          )}
        </div>
      ))}
    </div>
  );
};

export default UserProfile;
