import Button from "@/components/ui/Button";
import FileUpload from "@/components/ui/FileUploader";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import Gallery from "@/components/ui/Icons/Gallery";
import Trash from "@/components/ui/Icons/trash";
import TextInput from "@/components/ui/TextInput";
import React, { FC, useState } from "react";
interface IAttributePropertyProps {
  title: string;
}
const AttributeProperty: FC<IAttributePropertyProps> = ({ title }) => {
  const [showProperty, setShowProperty] = useState(false);
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleToggleProperty = () => {
    setShowProperty(!showProperty);
  };
  return (
    <div className="flex w-full flex-col gap-4 border py-1 rounded-lg px-2 border-neutral-200">
      <div
        onClick={handleToggleProperty}
        className="w-full flex justify-between items-center"
      >
        <p className="text-neutral-900">{title}</p>
        <div className="flex gap-2">
          <Button className="bg-transparent" onClick={handleDelete}>
            <Trash size={18} color="#454545" />
          </Button>
          <div className="w-[1px] h-5 bg-neutral-300" />
          <Button className="bg-transparent">
            <ArrowDown size={20} color="#3D3D3D" />
          </Button>
        </div>
      </div>
      {showProperty && (
        <>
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
              className="w-full h-10 bg-white"
              parent="w-1/2"
              label="قیمت"
              labelClassName="text-sm font-normal text-neutral-800"
            />
            <TextInput
              className="w-full h-10 bg-white"
              parent="w-1/2"
              label="وضعیت موجودی"
              labelClassName="text-sm font-normal text-neutral-800"
            />
          </div>
          <div className="flex flex-col w-full gap-3">
            <p className="'text-sm font-normal text-neutral-900">
              {"ابعاد (سانتیمتر)"}
            </p>
            <div className="w-full flex items-center justify-center gap-3 pb-2">
              <TextInput
                className="w-full h-10 bg-white"
                parent="w-1/2"
                label="طول"
                labelClassName="text-sm font-normal text-neutral-800"
              />
              <TextInput
                className="w-full h-10 bg-white"
                parent="w-1/2"
                label="عرض"
                labelClassName="text-sm font-normal text-neutral-800"
              />
              <TextInput
                className="w-full h-10 bg-white"
                parent="w-1/2"
                label="ارتفاع"
                labelClassName="text-sm font-normal text-neutral-800"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AttributeProperty;
