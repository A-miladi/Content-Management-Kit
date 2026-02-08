"use client";
import Button from "@/components/ui/Button";
import TickLine from "@/components/ui/Icons/TickLine";
import Image from "next/image";
import { FC, useState } from "react";
import toast from "react-hot-toast";

const mockGalleryImage = [
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/templates.png",
  "/assets/image/mockGallery2.png",
  "/assets/image/mockGallery3.png",
];

interface IUploadMediaFromGalleryProps {
  type: "image" | "video";
  onFilesSelected: (files: File[]) => void;
}

const UploadMediaFromGallery: FC<IUploadMediaFromGalleryProps> = ({
  type,
  onFilesSelected,
}) => {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleImageSelect = async (item: string) => {
    try {
      const response = await fetch(item);
      const blob = await response.blob();
      const file = new File([blob], item.split("/").pop() || "image.jpg", {
        type: blob.type,
      });

      setSelectedFiles((prevSelected) => {
        const isSelected = prevSelected.some((f) => f.name === file.name);
        let newSelected;

        if (isSelected) {
          newSelected = prevSelected.filter((f) => f.name !== file.name);
        } else {
          newSelected = [...prevSelected, file];
        }

        // Call the callback with the updated selection
        onFilesSelected(newSelected);
        return newSelected;
      });
    } catch (error) {
      toast.error("خطا در بارگذاری تصویر");
      console.error(error);
    }
  };

  const handleSubmit = () => {
    onFilesSelected(selectedFiles);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="flex flex-wrap max-h-[500px] overflow-y-auto flex-1 gap-4">
        {mockGalleryImage.map((item, index) => (
          <div
            key={index}
            className={`w-[156px] h-[156px] border rounded-lg cursor-pointer transition-all relative ${
              selectedFiles.some((f) => f.name === item.split("/").pop())
                ? "border-primary-500 border-2"
                : "border-gray-300"
            }`}
            onClick={() => handleImageSelect(item)}
          >
            <Image
              alt=""
              width={156}
              height={156}
              src={item}
              className="rounded-lg w-full h-full object-cover"
            />
            {selectedFiles.some((f) => f.name === item.split("/").pop()) && (
              <div className="bg-primary-500 absolute right-1 top-1 rounded">
                <TickLine color="#fff" size={20} />
              </div>
            )}
          </div>
        ))}
      </div>
      <Button
        disabled={selectedFiles.length === 0}
        className="h-10 font-medium text-base rounded-lg"
        onClick={handleSubmit}
      >
        انتخاب {type === "image" ? "تصویر" : "ویدئو"} از گالری
      </Button>
    </div>
  );
};

export default UploadMediaFromGallery;
