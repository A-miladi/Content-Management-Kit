"use client";
import WalletTopBar from "@/components/ui/Icons/WalletTopBar";
import useOutsideClick from "@/hooks/useOutsideClick";
import React, { FC, useRef } from "react";

const walletDetails = [
  {
    title: "گزارش صورت حساب",
    icon: <WalletTopBar color="currentColor" size={20} />,
  },
  {
    title: "فاکتورها",
    icon: <WalletTopBar color="currentColor" size={20} />,
  },
  {
    title: "تراکنش‌ها",
    icon: <WalletTopBar color="currentColor" size={20} />,
  },
  {
    title: "تخفیف‌ها",
    icon: <WalletTopBar color="currentColor" size={20} />,
  },
  {
    title: "مشخصات مالی",
    icon: <WalletTopBar color="currentColor" size={20} />,
  },
];

interface IWalletModalProps {
  onClose: () => void;
}

const WalletModal: FC<IWalletModalProps> = ({ onClose }) => {
  const Ref = useRef<HTMLDivElement>(null);
  useOutsideClick(Ref as React.RefObject<HTMLElement>, () => {
    onClose();
  });

  return (
    <div
      ref={Ref}
      className=" absolute top-14 z-20 -left-[35%] w-[234px] shadow-lg bg-white rounded-xl p-3 gap-3 flex flex-col"
    >
      <div className="w-full flex gap-2 hover:text-primary-800 cursor-pointer">
        <WalletTopBar color="currentColor" size={20} />
        <p>افزایش اعتبار</p>
      </div>
      <div className="w-full flex border-b pb-3  gap-2 hover:text-primary-800 cursor-pointer">
        <WalletTopBar color="currentColor" size={20} />
        <p>کد تخفیف</p>
      </div>
      {walletDetails.map((item, idx) => (
        <div
          key={idx}
          className="w-full flex gap-2 cursor-pointer hover:text-primary-800 "
        >
          <div>{item.icon}</div>
          <p className=" ">{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default WalletModal;
