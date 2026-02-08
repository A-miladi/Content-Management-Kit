import { IBasketData } from "@/types/basket";
import { FC, useRef } from "react";
import Basket from "../Basket";
import ArrowDown from "../ui/Icons/ArrowDown";
import { colors } from "@/store/settings";
import useOutsideClick from "@/hooks/useOutsideClick";
interface IBasketProps {
  basketData: IBasketData[];
  onClose: () => void;
}

const BasketModal: FC<IBasketProps> = ({ basketData ,onClose }) => {
    const Ref = useRef<HTMLDivElement>(null);
    useOutsideClick(Ref as React.RefObject<HTMLElement>, () => {
      onClose();
    });
  return (
    <div ref={Ref} className="hidden absolute bg-white shadow-lg md:flex flex-col overflow-hidden max-md:w-full rounded-lg md:mt-6 top-full z-40 max-lg:left-0">
      <div className="bg-[#F6F8F9] w-full px-2 py-3 flex justify-between items-center">
        <div className="w-1/2 flex items-center justify-start text-xs font-normal gap-2">
          <p>سبد خرید شما</p>
          <p className="text-[#6D6D6D] text-2xs">
  
            {`${basketData.length} عدد کالا`}
          </p>
        </div>
        <div className="w-1/2 flex items-center justify-end gap-2">
          <p className="text-xs font-normal">مشاهده ‌سبد خرید</p>
          <ArrowDown color="black" className="rotate-90" />
        </div>
      </div>
      <div className="max-h-64 flex flex-wrap overflow-y-auto">
        {basketData.map((i, idx) => (
          <Basket
            key={idx}
            title={i.title}
            description={i.description}
            color={i.color}
            colorName={i.colorName}
            image={i.image}
            price={i.price}
          />
        ))}
      </div>

      <div className="w-full flex items-center justify-center h-14 bg-neutral-50">
        <button style={{backgroundColor:colors.secondary}} className="w-[90%] h-10 rounded-lg flex items-center justify-center text-white">
          تسویه حساب
        </button>
      </div>
    </div>
  );
};

export default BasketModal;
