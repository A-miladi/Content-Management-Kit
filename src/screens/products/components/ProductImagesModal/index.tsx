"use client";
import Button from "@/components/ui/Button";
import Close from "@/components/ui/Icons/Close";
import { FC, useState } from "react";
import ModalImageSlider from "../ModalImagesSlider";
import Image from "next/image";

interface IModalProps {
  onClose: () => void;
  images:string[]
}

const ProductImagesModal: FC<IModalProps> = ({ onClose , images }) => {
  const [isShowAllImages, setIsShowAllImages] = useState(false);
  return (
    <div className="fixed inset-0 w-full h-full  bg-black bg-opacity-85 z-50 flex flex-col justify-between overflow-hidden">
      <div className="w-[748px] m-auto  bg-white py-8 px-6 shadow-custom_shadow rounded-2xl">
        <div className="  border-b pb-6 flex justify-between">
          <p className="font-bold text-2xl">تصاویر رسمی</p>
          <Button onClick={onClose} className="bg-transparent">
            <Close color="#000" size={32} />
          </Button>
        </div>
        <div className="flex-1">
          {isShowAllImages ? (
            <div className="w-full flex flex-wrap overflow-y-auto h-[600px] gap-4 mt-4 px-1">
              {images.map((item,idx)=>(
                <Image key={idx} alt="" width={800} height={800} src={item} className="w-[218px] rounded-xl border"/>
              ))}
            </div>
          ) : (
            <ModalImageSlider
            images={images}
              showArrows={true}
              isShowAllImages={() => setIsShowAllImages(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductImagesModal;
