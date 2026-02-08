"use client";
import Trash from "@/components/ui/Icons/trash";
import { colors } from "@/store/settings";
import { MustSellData } from "@/templates/classic/sections/MustSeller";
import { addCommasNumber } from "@/utils/addCommaNumber";
import toPersianDigits from "@/utils/toPersianDigits";
import BasketProduct from "./BasketProduct";
import BillBox from "./billBox";
import SameProduct from "./sameProduct";

function Basket() {
  const basketData = MustSellData.slice(0, 2);
  const BasketLength = basketData.length;
  const totalPrice = basketData.reduce((sum, item) => sum + item.price, 0);
  const totalDiscount = basketData.reduce(
    (sum, item) => sum + item.discount,
    0
  );
  const finalPrice = totalPrice + totalDiscount;
  return (
    <main className="md:w-[90%] max-w-[1225px] flex flex-col gap-8 items-center">
      <section className="w-full flex max-md:flex-col gap-8 h-full">
        <div className="md:w-2/3 w-full h-full flex flex-col gap-4">
          <div className="w-full pt-4 flex items-center justify-between max-md:border-b max-md:pb-3 max-md:px-4">
            <div className="flex gap-2 items-center">
              <p className=" text-xs md:text-lg font-medium text-neutral-950 pt-0.5">
                سبد خرید شما
              </p>
              <span
                style={{ backgroundColor: colors.secondary }}
                className="px-2 h-5 flex items-center justify-center pt-0.5 text-xs text-white rounded-sm"
              >{`${toPersianDigits(BasketLength.toString())} عدد کالا`}</span>
            </div>
            <button className="flex gap-2 items-center">
              <p className="text-neutral-400 text-xs md:text-sm font-medium">
                حذف کل سبد خرید
              </p>
              <Trash color="#888888" size={20} />
            </button>
          </div>
          {basketData.map((i, idx) => (
            <>
              <BasketProduct
                key={idx}
                title={i.title}
                guarantee={i.guarantee as string}
                image={i.image}
                color={i.color as string}
                colorName={i.colorName as string}
                percentDiscount={i.percent}
                discount={toPersianDigits(
                  addCommasNumber(i.discount.toString())
                )}
                price={toPersianDigits(addCommasNumber(i.price.toString()))}
              />
              <div className="w-full h-[1px] bg-neutral-100 md:hidden" />
            </>
          ))}
        </div>
        <div className="md:w-1/3 w-full h-full justify-center flex pt-4">
          <BillBox
            price={toPersianDigits(addCommasNumber(totalPrice.toString()))}
            discount={toPersianDigits(
              addCommasNumber(totalDiscount.toString())
            )}
            totalPrice={toPersianDigits(addCommasNumber(finalPrice.toString()))}
          />
        </div>
      </section>
      <section className="w-screen">
        <SameProduct />
      </section>
    </main>
  );
}

export default Basket;
