import Dropdown from "@/components/ui/DropDown";
import TextInput from "@/components/ui/TextInput";
import React from "react";

function Transportation() {
  return (
    <div className="w-full rounded-2xl border bg-white py-5 px-8 flex flex-col gap-5">
      <p className="text-neutral-950 font-medium text-base">حمل و نقل</p>
      <hr className="w-full bg-neutral-100" />
      <TextInput
        type="text"
        label="وزن (کیلوگرم)"
        className="border w-full h-12 rounded-lg text-neutral-900"
        labelClassName="text-neutral-900 text-sm font-normal"
      />

      <div className="w-full flex flex-col gap-4">
        <p className="font-normal text-sm text-neutral-900">ابعاد (سانتیمتر)</p>
        <div className="w-full flex gap-4">
          <TextInput
            type="text"
            label="طول"
            className="border w-full h-12 rounded-lg text-neutral-900"
            labelClassName="text-neutral-900 text-sm font-normal"
          />
          <TextInput
            type="text"
            label="عرض"
            className="border w-full h-12 rounded-lg text-neutral-900"
            labelClassName="text-neutral-900 text-sm font-normal"
          />
          <TextInput
            type="text"
            label="ارتفاع"
            className="border w-full h-12 rounded-lg text-neutral-900"
            labelClassName="text-neutral-900 text-sm font-normal"
          />
        </div>
      </div>
      <hr className="w-full bg-neutral-100" />
      <Dropdown
        onChange={() => {}}
        options={[]}
        label="کلاس حمل و نقل"
        labelClassName="text-neutral-900 text-sm font-normal"
        placeholder="کلاس حمل و نقلی وجود ندارد"
        className="h-12 border-neutral-100 rounded-lg px-4"
      />
    </div>
  );
}

export default Transportation;
