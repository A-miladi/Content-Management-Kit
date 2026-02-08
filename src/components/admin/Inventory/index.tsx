"use client";

import RadioButton from "@/components/RadioButton/inex";
import Checkbox from "@/components/ui/CheckBox";
import TickLine from "@/components/ui/Icons/TickLine";
import TextInput from "@/components/ui/TextInput";
import React, { useState } from "react";

function Inventory() {
  const [selectedValue, setSelectedValue] = useState<string>("Available");
  const [isJustOneItemTorBuy, setJustOneItemToBuy] = useState(false);

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-full rounded-2xl border bg-white py-5 px-8 flex flex-col gap-5">
        <p className="text-neutral-950 font-medium text-base">فهرست موجودی</p>
        <hr className="w-full bg-neutral-100" />

        <TextInput
          type="text"
          placeholder="pki-23779"
          label="شناسه محصول"
          className="border w-full h-12 rounded-lg text-neutral-900"
          labelClassName="text-neutral-900 text-sm font-normal "
        />
        <TextInput
          type="number"
          label="تعداد موجودی محصول"
          className="border w-full h-12 rounded-lg text-neutral-900"
          labelClassName="text-neutral-900 text-sm font-normal "
          placeholder="۱"
        />
        <div className="w-full flex flex-col">
          <p className="text-neutral-900 text-sm font-normal">
            وضعیت موجودی انبار
          </p>
          <div className="w-full flex gap-10 mt-4">
            <RadioButton
              label="موجود"
              value="Available"
              checked={selectedValue === "Available"}
              onChange={handleRadioChange}
            />
            <RadioButton
              label="ناموجود"
              value="NotAvailable"
              checked={selectedValue === "NotAvailable"}
              onChange={handleRadioChange}
            />
            <RadioButton
              label="در پیش خرید"
              value="PerOrder"
              checked={selectedValue === "PerOrder"}
              onChange={handleRadioChange}
            />
          </div>

          {selectedValue === "Available" && (
            <div className="mt-5">
              <TextInput
                type="number"
                label="آستانه کم بودن موجودی انبار"
                className="border w-full h-12 rounded-lg text-neutral-900"
                labelClassName="text-neutral-900 text-sm font-normal "
                placeholder="آستانه موجودی فروشگاه (2)"
              />
            </div>
          )}
        </div>
        <div className="w-full">
          <Checkbox
            icon={<TickLine color="#fff" size={16} />}
            checked={!isJustOneItemTorBuy}
            onChange={() => setJustOneItemToBuy(!isJustOneItemTorBuy)}
            label="خریدها را به 1 مورد در هر سفارش محدود کنید"
            className="text-neutral-600 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default Inventory;
