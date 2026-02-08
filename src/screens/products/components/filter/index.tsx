import { Collapse } from "@/components/ui/collapse";
import Close from "@/components/ui/Icons/Close";
import ToggleSwitch from "@/components/ui/Switcher";
import { colors } from "@/store/settings";
import { useState } from "react";

const SideBarData = [
  { title: "قیمت", description: "قیمت" },
  { title: "برند", description: "برند" },
  { title: "تعداد سیمکارت", description: "تعداد سیمکارت" },
  { title: "رنگ", description: "رنگ" },
  { title: "دسته‌بندی", description: "دسته‌بندی" },
  { title: "حافظه داخلی", description: "حافظه داخلی" },
];
interface IFilterProductProps {
  onClick?: () => void;
}
function FilterProduct({ onClick }: IFilterProductProps) {
  const [isOpen, setIsOpen] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setIsOpen((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="w-full max-md:h-full bg-white z-10 px-4 py-1 flex flex-col md:border border-neutral-100 md:rounded-2xl">
      <div className=" w-full py-3 flex justify-between border-b border-neutral-100">
        <button className="text-sm font-normal">فیلترها</button>
        <div className="flex items-center justify-center gap-2">
          <button className="text-sm font-normal text-neutral-400">
            حذف فیلترها
          </button>
          <button onClick={onClick} className="md:hidden">
            <Close color="#3D3D3D" size={20} />
          </button>
        </div>
      </div>
      <ToggleSwitch
        label="محصولات تخفیف دار "
        className="py-4 border-b border-neutral-100 rounded-none bg-transparent justify-between px-0"
        color={colors.primary}
      />
      {SideBarData.map((i, index) => (
        <Collapse
          key={index}
          isOpen={isOpen === index}
          toggleCollapse={() => handleToggle(index)}
          title={i.title}
          className={`py-4 ${
            index !== SideBarData.length - 1
              ? "border-b border-neutral-100"
              : ""
          }`}
        >
          <p className="w-full h-6 text-xs flex items-center justify-center bg-neutral-300 text-neutral-50 rounded-lg">
            {i.description}
          </p>
        </Collapse>
      ))}
    </div>
  );
}

export default FilterProduct;
