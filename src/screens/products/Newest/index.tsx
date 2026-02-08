import { MustSellData } from "@/templates/classic/sections/MustSeller";
import ProductsBox from "../components/productsBox";
import toPersianDigits from "@/utils/toPersianDigits";
import { addCommasNumber } from "@/utils/addCommaNumber";

function Newest() {
  const Newest = MustSellData.slice(0, 3);
  return (
    <div className="w-full flex flex-wrap gap-4">
      {Newest.map((item, index) => (
        <div
          key={index}
          className="md:w-[32%] w-full flex flex-col items-center"
        >
          <ProductsBox
            image={item.image}
            title={item.title}
            description={item.description}
            percentDiscount={item.percent}
            price={toPersianDigits(addCommasNumber(item.price.toString()))}
            discount={toPersianDigits(
              addCommasNumber(item.discount.toString())
            )}
          />
          <div className="md:hidden w-[90%] h-[1px] bg-neutral-300" />
        </div>
      ))}
    </div>
  );
}

export default Newest;
