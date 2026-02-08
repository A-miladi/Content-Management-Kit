"use client";
import RadioButton from "@/components/RadioButton/inex";
import Button from "@/components/ui/Button";
import FileUpload from "@/components/ui/FileUploader";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Gallery from "@/components/ui/Icons/Gallery";
import Trash from "@/components/ui/Icons/trash";
import Spinner from "@/components/ui/Spinner";
import TextInput from "@/components/ui/TextInput";
import { API_URL } from "@/constants/api";
import usePost from "@/hooks/usePost";
import usePut from "@/hooks/usePut";
import { IFeatureValue, IStockStatus } from "@/services/product";
import { addCommas } from "@/utils/addCommas";
import { FC, useEffect, useState } from "react";
import toast from "react-hot-toast";

interface IAttributeProps {
  title: string;
  FeatureValue: IFeatureValue[];
  featureId: string;
  reFetch: () => void;
}

interface IFeatureValueState {
  [key: string]: {
    rate: string;
    stock_quantity: string;
    Length: string;
    Width: string;
    Height: string;
    stock_status: IStockStatus;
  };
}

const AttributeBox: FC<IAttributeProps> = ({
  title,
  FeatureValue,
  featureId,
  reFetch,
}) => {
  const [showProperty, setShowProperty] = useState(false);
  const [expandedFeatureId, setExpandedFeatureId] = useState<string | null>(
    null
  );
  const [inputValue, setInputValue] = useState("");
  const [featureValues, setFeatureValues] = useState<IFeatureValueState>({});

  useEffect(() => {
    const initialState = FeatureValue.reduce<IFeatureValueState>((acc, fv) => {
      acc[fv.id as string] = {
        rate: fv.rate?.toString() ?? "",
        stock_quantity: fv.stock_quantity?.toString() ?? "",
        Length: fv.Length?.toString() ?? "",
        Width: fv.Width?.toString() ?? "",
        Height: fv.Height?.toString() ?? "",
        stock_status: fv.stock_status || "AVAILABLE",
      };
      return acc;
    }, {});
    setFeatureValues(initialState);
  }, [FeatureValue]);

  const { execute: createFeature, loading: isCreated } = usePost<
    IFeatureValue,
    IFeatureValue
  >(API_URL.ProductFeature.AddFeatureValue, {
    onSuccess: () => {
      toast.success("مقدار ویژگی با موفقیت اضافه شد");
      setInputValue("");
      reFetch();
    },
    onError: (error) => toast.error(error),
  });

  const handleAddAttribute = () => {
    if (!inputValue.trim()) {
      toast.error("لطفا مقدار ویژگی را وارد کنید");
      return;
    }

    createFeature({
      featureId,
      name: inputValue.trim(),
      rate: "",
      stock_status: "AVAILABLE",
      Length: "",
      Height: "",
      Width: "",
      stock_quantity: 0,
    });
  };

  const { execute: updateFeatureValue } = usePut<IFeatureValue, IFeatureValue>(
    `${API_URL.ProductFeature.updateValue}/`,
    {
      onSuccess: () => {
        toast.success("مقادیر با موفقیت به‌روزرسانی شد");
        reFetch();
      },
      onError: (error) => toast.error(error),
    }
  );

  const handleUpdateFeature = (featureValueId: string) => {
    const values = featureValues[featureValueId];

    const updatedFeature: IFeatureValue = {
      ...values,
      featureId: featureId,
      id: featureValueId,
      stock_quantity: Number(values.stock_quantity),
    };

    updateFeatureValue(updatedFeature, featureValueId);
  };

  const handleValueChange = (
    featureValueId: string,
    field: keyof IFeatureValueState[string],
    value: string
  ) => {
    setFeatureValues((prev) => ({
      ...prev,
      [featureValueId]: {
        ...prev[featureValueId],
        [field]: value,
      },
    }));
  };

  const handleStockStatusChange = (featureId: string, status: IStockStatus) => {
    setFeatureValues((prev) => ({
      ...prev,
      [featureId]: {
        ...prev[featureId],
        stock_status: status,
      },
    }));
  };

  const handleToggleProperty = () => setShowProperty(!showProperty);
  const handleToggleProperties = (featureId: string) => {
    setExpandedFeatureId((prev) => (prev === featureId ? null : featureId));
  };

  return (
    <div className="w-full p-2 bg-neutral-50 rounded-lg flex flex-col gap-2 border border-neutral-100">
      <div
        onClick={handleToggleProperty}
        className="w-full flex justify-between items-center cursor-pointer"
      >
        <p className="text-neutral-900">{title}</p>
        <div className="flex gap-2">
          <Button className="bg-transparent">
            <Trash size={18} color="#454545" />
          </Button>
          <div className="w-[1px] h-5 bg-neutral-300" />
          <Button className="bg-transparent">
            <ArrowDown
              size={20}
              color="#3D3D3D"
              className={`transition-transform ${showProperty ? "rotate-180" : ""}`}
            />
          </Button>
        </div>
      </div>

      {showProperty && (
        <div className="flex flex-col border-t border-dashed border-neutral-300 gap-3 py-2">
          <p className="text-sm font-normal text-neutral-900">
            افزودن مقدار ویژگی
          </p>
          <div className="w-full h-12 border border-neutral-100 bg-white rounded-lg flex justify-between items-center">
            <TextInput
              className="w-full h-12 text-neutral-950"
              parent="w-full"
              placeholder="مقدار ویژگی جدید را وارد کنید"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddAttribute()}
            />
            <Button
              className="text-neutral-400 bg-transparent h-full w-28 text-sm font-normal"
              onClick={handleAddAttribute}
            >
              {isCreated ? <Spinner size="small" /> : "+ افزودن"}
            </Button>
          </div>

          {FeatureValue.map((feature, key) => (
            <div
              key={key}
              className={`flex w-full flex-col border p-2 rounded-lg bg-neutral-100 gap-2  ${expandedFeatureId === feature.id && "border-primary-700 border-2"}`}
            >
              <div
                onClick={() => handleToggleProperties(feature.id as string)}
                className="w-full flex justify-between items-center cursor-pointer"
              >
                <p className="text-neutral-900">{feature.name}</p>
                <div className="flex gap-2">
                  <Button className="bg-transparent">
                    <Trash size={18} color="#454545" />
                  </Button>
                  <div className="w-[1px] h-5 bg-neutral-300" />
                  <Button className="bg-transparent">
                    <ArrowDown
                      size={20}
                      color="#3D3D3D"
                      className={`transition-transform ${expandedFeatureId === feature.id ? "rotate-180" : ""}`}
                    />
                  </Button>
                </div>
              </div>

              {expandedFeatureId === feature.id && (
                <div className={`gap-4 flex flex-col`}>
                  <FileUpload
                    onFileSelect={() => {}}
                    label={
                      <div className="flex flex-col gap-2 items-center justify-center py-2">
                        <Gallery size={48} color="#B0B0B0" />
                        <p className="text-sm font-normal text-neutral-800">
                          افزودن تصویر
                        </p>
                      </div>
                    }
                    accept="image/*"
                    className="w-full min-h-24 max-h-32"
                    BoxStyle="border-dashed border-2 bg-white border-neutral-200"
                  />

                  <div className="w-full flex items-center justify-center gap-3">
                    <TextInput
                      className="w-full h-10 bg-white text-neutral-900"
                      parent="w-1/2"
                      labelClassName="mb-0"
                      label="قیمت"
                      value={addCommas(featureValues[feature.id]?.rate ?? "")}
                      onChange={(e) =>
                        handleValueChange(
                          feature.id as string,
                          "rate",
                          e.target.value.replace(/,/g, "")
                        )
                      }
                      onKeyDown={(e) => {
                        if (
                          !/[0-9.]/.test(e.key) &&
                          e.key !== "Backspace" &&
                          e.key !== "Delete" &&
                          e.key !== "Tab"
                        ) {
                          e.preventDefault();
                        }
                      }}
                    />
                    <TextInput
                      className="w-full h-10 bg-white text-neutral-900"
                      parent="w-1/2"
                      labelClassName="mb-0"
                      label="تعداد موجودی"
                      value={featureValues[feature.id]?.stock_quantity ?? ""}
                      onChange={(e) =>
                        handleValueChange(
                          feature.id as string,
                          "stock_quantity",
                          e.target.value
                        )
                      }
                      onKeyDown={(e) => {
                        if (
                          !/[0-9]/.test(e.key) &&
                          e.key !== "Backspace" &&
                          e.key !== "Delete" &&
                          e.key !== "Tab"
                        ) {
                          e.preventDefault();
                        }
                      }}
                    />
                  </div>

                  <div className="w-full flex items-center justify-between px-1 my-4">
                    <p className="text-neutral-900 text-sm font-normal">
                      موجودی انبار :
                    </p>
                    <div className="flex gap-8">
                      {["AVAILABLE", "NOT_AVAILABLE", "IN_DRAFT"].map(
                        (status) => (
                          <RadioButton
                            key={status}
                            label={
                              status === "AVAILABLE"
                                ? "موجود"
                                : status === "NOT_AVAILABLE"
                                  ? "ناموجود"
                                  : "در پیش خرید"
                            }
                            value={status}
                            checked={
                              featureValues[feature.id as string]
                                ?.stock_status === status
                            }
                            onChange={() =>
                              handleStockStatusChange(
                                feature.id as string,
                                status as IStockStatus
                              )
                            }
                          />
                        )
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col w-full gap-3">
                    <p className="text-sm font-normal text-neutral-900">
                      ابعاد (سانتیمتر)
                    </p>
                    <div className="w-full flex items-center justify-center gap-3 pb-2">
                      {["Length", "Width", "Height"].map((dimension) => (
                        <TextInput
                          key={dimension}
                          className="w-full h-10 bg-white text-neutral-900"
                          parent="w-1/2"
                          labelClassName="mb-0"
                          label={
                            dimension === "Length"
                              ? "طول"
                              : dimension === "Width"
                                ? "عرض"
                                : "ارتفاع"
                          }
                          value={
                            featureValues[feature.id as string]?.[
                              dimension as keyof IFeatureValueState[string]
                            ] ?? ""
                          }
                          onChange={(e) =>
                            handleValueChange(
                              feature.id as string,
                              dimension as keyof IFeatureValueState[string],
                              e.target.value
                            )
                          }
                          onKeyDown={(e) => {
                            if (
                              !/[0-9]/.test(e.key) &&
                              e.key !== "Backspace" &&
                              e.key !== "Delete" &&
                              e.key !== "Tab"
                            ) {
                              e.preventDefault();
                            }
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="w-full flex justify-end">
                    <Button
                      className="bg-primary-700 text-white p-2"
                      onClick={() => handleUpdateFeature(feature.id ?? "")}
                    >
                      ذخیره تغییرات
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AttributeBox;
