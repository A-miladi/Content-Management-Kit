"use client";
import Button from "@/components/ui/Button";
import TextInput from "@/components/ui/TextInput";
import { useState } from "react";
import AttributeBox from "./attributeBox";
import { IProductFeature, IProductFeatureData } from "@/services/product";
import usePost from "@/hooks/usePost";
import { API_URL } from "@/constants/api";
import { useAddProduct } from "@/store/useAddProduct";
import toast from "react-hot-toast";
import Spinner from "@/components/ui/Spinner";
import useFetch from "@/hooks/useFetch";

function Attribute() {
  const [inputValue, setInputValue] = useState("");
  const { product } = useAddProduct();
  const {
    data,
    refetch,
    loading: fetchLoading,
  } = useFetch<IProductFeature>(
    `${API_URL.ProductFeature.GetProductFeature}/${product.id}`
  );
  const { execute, loading } = usePost<
    IProductFeatureData,
    IProductFeatureData
  >(API_URL.ProductFeature.AddFeature, {
    onSuccess() {
      setInputValue("");
      refetch();
    },
    onError(error) {
      toast.error(error);
    },
  });

  const handleAddAttribute = () => {
    if (!inputValue.trim()) {
      toast.error("لطفا ویژگی را وارد کنید");
      return;
    }

    if (!product?.id) {
      toast.error("محصولی انتخاب نشده است");
      return;
    }

    const featureData: IProductFeatureData = {
      productId: product.id,
      feature: inputValue.trim(),
    };
    execute(featureData);
  };

  return (
    <div className=" w-full bg-white p-3 rounded-xl">
      <div className="w-full pb-3 border-b border-dashed flex justify-between items-center">
        <p>ویژگی‌های محصول</p>
      </div>
      <div className="py-3 flex flex-col gap-3">
        <h2 className="text-neutral-800 text-sm pr-1">نام ویژگی </h2>
        <div className="w-full h-12 border border-neutral-100 rounded-lg flex justify-between items-center">
          <TextInput
            className="w-full h-12 text-neutral-950"
            parent="w-full"
            placeholder="ویژگی محصول را وارد کنید"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddAttribute();
              }
            }}
          />
          <Button
            className="text-neutral-400 bg-transparent h-full w-28 text-sm font-normal"
            onClick={handleAddAttribute}
          >
            {loading ? <Spinner size="small" /> : "+ افزودن"}
          </Button>
        </div>
        {fetchLoading ? (
          <Spinner />
        ) : (
          <div className="flex flex-wrap gap-2 overflow-x-hidden overflow-y-auto">
            {data?.data.map((i, index) => (
              <AttributeBox
                reFetch={refetch}
                featureId={i.id as string}
                key={index}
                title={i.feature}
                FeatureValue={i.FeatureValue || []}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Attribute;
