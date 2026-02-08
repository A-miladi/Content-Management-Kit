import TickCircle from "@/components/ui/Icons/TickCircle";
import { colors } from "@/store/settings";
import ProductOptions from "../ProductOptions";
import Warranty from "@/components/ui/Icons/Warranty";
import { FC } from "react";
import { addCommas, toPersianNumber } from "@/utils/addCommas";
import Button from "@/components/ui/Button";

const mockOptions = [
  {
    option: "موجود در انبار ( ارسال فوری )",
    id: 1,
    icon: <TickCircle size={18} color={colors.primary} />,
  },
  {
    option: "18 ماه گارانتی شرکتی",
    id: 2,
    icon: <Warranty size={18} color={colors.primary} />,
  },
];

interface IProductBoxProp {
  price: string;
  percentDiscount: string;
  percent: string;
}

const ProductPriceBox: FC<IProductBoxProp> = ({
  percent,
  percentDiscount,
  price,
}) => {
  return (
    <div className=" fixed bottom-0 w-full lg:relative border rounded-2xl shadow-custom_shadow bg-white py-3 px-4 lg:p-5 lg:flex flex-col ">
      <ProductOptions options={mockOptions} />
      <div className="w-full flex justify-between items-center lg:mt-6">
        <div className="w-1/2 flex items-center">
          <div
            style={{ backgroundColor: colors.secondary }}
            className="px-2 h-8 pt-1  flex items-center justify-center rounded-lg"
          >
            <span className="ml-1 text-white">%</span>
            <p className="text-sm font-bold text-white">
              {toPersianNumber(percent)}
            </p>
          </div>
        </div>
        <div className="w-1/2 flex flex-col gap-2">
          {percentDiscount && percentDiscount.length > 1 && (
            <div className=" flex gap-1 justify-end ">
              <div className="flex relative ">
                <p
                  style={{ color: colors.secondary }}
                  className=" font-normal text-xs"
                >
                  {toPersianNumber(addCommas(percentDiscount || ""))}
                </p>

                <hr
                  style={{ backgroundColor: colors.secondary }}
                  className="w-full h-[1px] absolute top-2 right-0"
                />
              </div>
              <p
                style={{ color: colors.secondary }}
                className=" font-normal text-xs"
              >
                تومان
              </p>
            </div>
          )}

          <p className="font-bold text-sm flex  justify-end w-full">
            {toPersianNumber(addCommas(price))} تومان
          </p>
        </div>
      </div>
      <Button className="w-full bg-blue-600 mt-8 h-10 rounded-lg">
        افزودن به سبد خرید
      </Button>
    </div>
  );
};

export default ProductPriceBox;
