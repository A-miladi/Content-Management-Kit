import MultiSelect from "@/components/ui/MultiSelect/MultiSelect";
import { API_URL } from "@/constants/api";
import useFetch from "@/hooks/useFetch";
import { IProduct, IProductData } from "@/services/product";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { useState } from "react";

function LinkedProduct() {
  const { webInfo } = useWebInfoStore();
  const [buyMoreSelected, setBuyMoreSelected] = useState<string[]>([]);
  const [crossSellsSelected, setCrossSellsSelected] = useState<string[]>([]);
  const [isShowCrossSellsMessage, setIsShowCrossSellsMessage] = useState(false);
  const [isBuyMoreMessage, setIsBuyMoreMessage] = useState(false);

  const handleBuyMoreChange = (
    selectedOptions: { value: string; label: string }[]
  ) => {
    setBuyMoreSelected(selectedOptions.map((option) => option.value));
  };

  const handleCrossSellsChange = (
    selectedOptions: { value: string; label: string }[]
  ) => {
    setCrossSellsSelected(selectedOptions.map((option) => option.value));
  };

  const { data } = useFetch<IProduct>(
    `${API_URL.product.FilterProduct}/${webInfo.id}`
    // { autoFetch: false }
  );

  function parseData(data?: IProductData[]) {
    if (!data) return [];
    return data.reduce(
      (acc: { value: string; label: string }[], item: IProductData) => {
        if (item.id) {
          acc.push({ value: item.id, label: item.name });
        }
        return acc;
      },
      []
    );
  }

  return (
    <div className="w-full bg-white py-5 px-8 flex flex-col gap-2">
      <p className="text-neutral-950 font-medium text-base border-b border-dashed pb-4">
        محصولات پیوند شده
      </p>

      <div className="w-full flex gap-5 mt-4">
        <MultiSelect
          showTooltip={true}
          tooltipDescription="پر فروش‌ترین محصولاتی هستند که شما به مشتری پیشنهاد می‌دهید به
                جای محصولاتی که در حال حاضر می‌بینند خریداری کنند که ارزشمندتر و
                بهتر و یا گران‌تر هستند"
          label="تشویق برای خرید بیشتر"
          labelClassName="text-neutral-900 text-sm font-normal"
          onChange={handleBuyMoreChange}
          options={parseData(data?.data?.products)}
          selectedValues={buyMoreSelected}
          placeholder="جستجو برای یک محصول"
          setShowContent={setIsBuyMoreMessage}
          showContent={isBuyMoreMessage}
        />

        <MultiSelect
          label="محصولات مشابه (Cross-sells)"
          labelClassName="text-neutral-900 text-sm font-normal"
          onChange={handleCrossSellsChange}
          options={parseData(data?.data?.products)}
          selectedValues={crossSellsSelected}
          placeholder="جستجو برای یک محصول"
          showTooltip={true}
          tooltipDescription="محصولات Cross-sells محصولاتی هستند که به مشتری پیشنهاد می‌کنید
                تا به همراه محصول حاضر خریداری شوند."
          setShowContent={setIsShowCrossSellsMessage}
          showContent={isShowCrossSellsMessage}
        />
      </div>
    </div>
  );
}

export default LinkedProduct;
