import ArrowUp from "@/components/ui/Icons/ArrowUp";
import FilterProduct from "../components/filter";
interface IProductSideBarProps {
  onClose?: () => void;
}
function ProductSideBar({ onClose }: IProductSideBarProps) {
  return (
    <section className="w-full flex flex-col pt-1 pr-1 gap-5">
      <div className="flex gap-1 items-center max-md:hidden">
        <p className="text-neutral-400 text-sm font-normal">فروشگاه دیجی‌لند</p>
        <ArrowUp className="-rotate-90" color="#5D5D5D" size={14} />
        <p className="text-neutral-400 text-sm font-normal">موبایل</p>
      </div>
      <FilterProduct onClick={onClose} />
    </section>
  );
}

export default ProductSideBar;
