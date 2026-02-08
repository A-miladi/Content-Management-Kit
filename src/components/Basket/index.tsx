import Plus from "@/components/ui/Icons/Plus";
import Trash from "@/components/ui/Icons/trash";
import { colors } from "@/store/settings";
import Image, { StaticImageData } from "next/image";
import { FC, useState } from "react";

interface IBasketProps {
  title: string;
  description: string;
  color: string;
  colorName: string;
  price: string;
  image: string | StaticImageData;
}
const Basket: FC<IBasketProps> = ({
  title,
  description,
  color,
  colorName,
  price,
  image,
}) => {
  const [quantity, setQuantity] = useState(1);
  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };
  return (
    <div className="w-full md:w-[314px] bg-white flex flex-wrap items-center  overflow-hidden">
      <div className="w-full flex flex-col items-center overflow-hidden">
        <div className="flex items-center justify-center w-[90%] pt-4 py-5 border-b border-neutral-100">
          <Image src={image} width={83} height={84} alt="S24" />
          <div className="w-full flex flex-col items-start justify-between px-2 text-xs gap-2">
            <p>{title}</p>
            <p className="text-[#6D6D6D] ">{description}</p>
            <div  style={{borderColor:colors.secondary}} className="flex items-center justify-center p-0.5 gap-1 rounded-lg border text-2xs">
              <div className={`w-5 h-5 bg-[${color}] rounded-md`} />
              <p>{colorName}</p>
            </div>
          </div>
        </div>
        <div className="w-full px-4 py-4 flex justify-between font-normal bg-gradient-to-t from-neutral-50">
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={handleIncrement}
              style={{borderColor:colors.secondary}}
              className="w-6 h-6 border text-[#6D6D6D] flex items-center justify-center rounded text-xs"
            >
              <Plus size={8} color="#6D6D6D" />
            </button>
            <p className="text-sm font-normal">{quantity}</p>
            <button
              onClick={handleDecrement}
              style={{borderColor:colors.secondary}}
              className="w-6 h-6 flex items-center justify-center border rounded"
            >
              {quantity <= 1 ? (
                <Trash size={12} color="#6D6D6D" />
              ) : (
                <p className="text-2xl pt-0.5 text-[#6D6D6D]"> - </p>
              )}
            </button>
          </div>
          <p>{`${price ? price : "۰"} تومان`}</p>
        </div>
      </div>
    </div>
  );
};

export default Basket;
