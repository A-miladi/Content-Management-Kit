"use client";
import WalletTopBar from "@/components/ui/Icons/WalletTopBar";
import { addCommas, toPersianNumber } from "@/utils/addCommas";
import { useState } from "react";
import WalletModal from "../WalletModal";

const mockWalletPrice = "25152737";
function TopBarWallet() {
  const [showSubItem, setShowSubItem] = useState(false);
  return (
    <div
      onClick={() => setShowSubItem(true)}
      className="hidden lg:flex items-center justify-between border p-2 rounded-lg gap-2 relative"
    >
      <div className=" border-l border-neutral-200 pl-2">
        <WalletTopBar color="#000" size={24} />
      </div>
      <p className="text-neutral-800 text-xs">
        {toPersianNumber(addCommas(mockWalletPrice))}
      </p>
      <p className="text-xs text-neutral-500">ریال</p>

      {showSubItem && <WalletModal onClose={() => setShowSubItem(false)} />}
    </div>
  );
}

export default TopBarWallet;
