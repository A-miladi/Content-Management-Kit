import { colors } from "@/store/settings";
import React, { FC } from "react";
interface IOption {
  option: string;
  id: number;
  icon: React.JSX.Element;
}

interface IOptionsProps {
  options: IOption[];
}

const ProductOptions: FC<IOptionsProps> = ({ options }) => {
  return (
    <div className="hidden lg:flex w-full  flex-col gap-1">
      {options.map((item, idx) => (
        <div
          key={idx}
          style={{ backgroundColor: colors.backgroundOpacity }}
          className="w-full flex gap-2 py-4 px-3 rounded-xl"
        >
          {item.icon}
          <p className="text-neutral-950 font-normal text-sm ">{item.option}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductOptions;
