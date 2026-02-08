"use client";
import Button from "@/components/ui/Button";
import Close from "@/components/ui/Icons/Close";
import Gallery from "@/components/ui/Icons/Gallery";
import Image from "next/image";
import React, { FC, useRef, useState } from "react";

interface IUploadMediaProps {
  type: "image" | "video";
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
}

const UploadMedia: FC<IUploadMediaProps> = ({
  type,
  onFilesSelected,
  multiple = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset input to allow selecting same file again
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const newFiles = multiple ? Array.from(files) : [files[0]]; // Only take first file if not multiple

    setSelectedFiles(newFiles);
    onFilesSelected(newFiles);
  };

  const handleRemove = (index: number) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(updatedFiles);
    onFilesSelected(updatedFiles);
  };

  return (
    <div className="flex flex-wrap items-center w-full">
      <div
        onClick={handleClick}
        className="relative flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 text-neutral-950 py-5"
      >
        <Gallery color="#B0B0B0" size={64} className="hidden lg:flex" />
        <p className="hidden lg:flex mt-2 text-xs font-medium lg:text-lg">
          {type === "image" ? "افزودن تصویر" : "افزودن ویدئو"}
        </p>
      </div>

      <div className="w-full flex flex-wrap gap-4 mt-6 p-2 max-h-[320px] overflow-y-auto">
        {selectedFiles.map((file, index) => (
          <div key={index} className="relative group">
            {type === "image" ? (
              <Image
                width={156}
                height={156}
                src={URL.createObjectURL(file)}
                alt={`Uploaded ${index + 1}`}
                className="w-32 h-32 object-cover rounded-lg"
              />
            ) : (
              <video
                src={URL.createObjectURL(file)}
                controls
                className="w-32 h-32 object-cover rounded-lg"
              />
            )}
            <Button
              onClick={() => handleRemove(index)}
              className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Close size={18} color="#EA2425" />
            </Button>
          </div>
        ))}
      </div>

      <input
        ref={fileInputRef}
        className="hidden"
        type="file"
        accept={type === "image" ? "image/*" : "video/*"}
        onChange={handleFileChange}
        multiple={multiple}
      />
    </div>
  );
};

export default UploadMedia;
