"use client";

import RadioButton from "@/components/RadioButton/inex";
import Checkbox from "@/components/ui/CheckBox";
import TickLine from "@/components/ui/Icons/TickLine";
import TextInput from "@/components/ui/TextInput";
import { IStockStatus } from "@/services/product";
import { useAddProduct } from "@/store/useAddProduct";
import React, { useState } from "react";

function Inventory() {
  const [selectedValue, setSelectedValue] = useState<IStockStatus>("AVAILABLE");
  const [isJustOneItemTorBuy, setJustOneItemToBuy] = useState(false);

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value as IStockStatus);
    setProduct({
      ...product,
      stock_status: event.target.value as IStockStatus,
    });
  };

  const { setProduct, product } = useAddProduct();

  return (
    <div className="w-full h-full flex justify-center">
      <div className="w-full bg-white py-5 px-8 flex flex-col items-center">
        <p className="text-neutral-950 w-full font-medium text-base border-b border-dashed pb-4">
          فهرست موجودی
        </p>
        <div className="w-full flex gap-4 my-5">
          <TextInput
            type="number"
            label="تعداد موجودی محصول"
            value={product.stock_quantity || ""}
            onChange={(e) => {
              const newValue =
                e.target.value === "" ? null : Number(e.target.value);
              setProduct({ ...product, stock_quantity: newValue });
            }}
            className="border w-1/3 h-12 rounded-lg text-neutral-900"
            labelClassName="text-neutral-900 text-sm font-normal "
            placeholder="۱"
          />
        </div>

        <div className="w-full flex flex-col mb-3 bg-neutral-50 p-4 rounded-lg">
          <p className="text-neutral-900 text-sm font-normal">
            وضعیت موجودی انبار
          </p>
          <div className="w-full flex gap-10 mt-4">
            <RadioButton
              label="موجود"
              value="AVAILABLE"
              checked={selectedValue === "AVAILABLE"}
              onChange={handleRadioChange}
            />
            <RadioButton
              label="ناموجود"
              value="NOT_AVAILABLE"
              checked={selectedValue === "NOT_AVAILABLE"}
              onChange={handleRadioChange}
            />
            <RadioButton
              label="در پیش خرید"
              value="IN_DRAFT"
              checked={selectedValue === "IN_DRAFT"}
              onChange={handleRadioChange}
            />
          </div>

          {selectedValue === "AVAILABLE" && (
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
            onChange={() => {
              setJustOneItemToBuy(!isJustOneItemTorBuy);
              setProduct({ ...product, stock_one: isJustOneItemTorBuy });
            }}
            label="خریدها را به 1 مورد در هر سفارش محدود کنید"
            className="text-neutral-600 text-sm"
          />
        </div>
      </div>
    </div>
  );
}

export default Inventory;
