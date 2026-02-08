import TextInput from "@/components/ui/TextInput";
import { useAddProduct } from "@/store/useAddProduct";
import { addCommas, toEnglishNumber } from "@/utils/addCommas";
import toPersianDigits from "@/utils/toPersianDigits";

function Pricing() {
  const { setProduct, product } = useAddProduct();

  return (
    <div className="w-full flex flex-col rounded-2xl p-4 gap-5">
      <span className="w-full pb-4 border-b border-dashed">قیمت محصول</span>
      <div className="flex gap-4">
        <TextInput
          required
          type="text"
          value={toPersianDigits(addCommas(String(product.regular_price)))}
          parent="w-full"
          className="w-full border h-10 text-black"
          label=" قیمت عادی (تومان)"
          labelClassName="text-neutral-600 text-xs"
          onChange={(e) =>
            setProduct({
              ...product,
              regular_price: toEnglishNumber(
                String(e.target.value.replace(/,/g, ""))
              ),
            })
          }
        />

        <TextInput
          type="text"
          value={toPersianDigits(addCommas(String(product.sale_price)))}
          parent="w-full"
          className="w-full border h-10 text-black"
          label="قیمت فروش ویژه (تومان)"
          labelClassName="text-neutral-600 text-xs"
          onChange={(e) =>
            setProduct({
              ...product,
              sale_price: toEnglishNumber(
                String(e.target.value.replace(/,/g, ""))
              ),
            })
          }
        />
      </div>
    </div>
  );
}

export default Pricing;
