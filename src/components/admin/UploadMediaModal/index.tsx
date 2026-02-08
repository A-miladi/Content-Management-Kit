"use client";
import Button from "@/components/ui/Button";
import useOutsideClick from "@/hooks/useOutsideClick";
import React, { useRef, useState } from "react";
import UploadMediaFromGallery from "../UploadMediaFromGallery";
import UploadNewMedia from "../UploadNewMedia";

type ModalTab = "UPLOAD_FROM_GALLERY" | "UPLOAD_NEW";

interface IUploadMediaModalProps {
  type: "image" | "video";
  onClose: () => void;
  onFilesSelected: (files: File[]) => void;
}

const UploadMediaModal: React.FC<IUploadMediaModalProps> = ({
  type,
  onClose,
  onFilesSelected,
}) => {
  const [activeTab, setActiveTab] = useState<ModalTab>("UPLOAD_FROM_GALLERY");
  const modalRef = useRef<HTMLDivElement>(null);

  useOutsideClick(modalRef as React.RefObject<HTMLElement>, onClose);

  const handleFilesSelected = (files: File[]) => {
    onFilesSelected(files);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div
        ref={modalRef}
        className="w-[732px] h-[636px] flex flex-col bg-white rounded-xl shadow-custom_shadow gap-6 px-5 py-6"
      >
        <div className="flex gap-10 border-b border-neutral-100">
          <Button
            className={`bg-transparent text-neutral-950 py-2 rounded-none ${
              activeTab === "UPLOAD_FROM_GALLERY" &&
              "text-primary-700 border-b-2 border-primary-700"
            }`}
            onClick={() => setActiveTab("UPLOAD_FROM_GALLERY")}
          >
            بارگذاری {type === "image" ? "تصویر" : "ویدئو"} از گالری
          </Button>
          <Button
            className={`bg-transparent text-neutral-950 py-2 rounded-none ${
              activeTab === "UPLOAD_NEW" &&
              "text-primary-700 border-b-2 border-primary-700"
            }`}
            onClick={() => setActiveTab("UPLOAD_NEW")}
          >
            بارگذاری {type === "image" ? "تصویر" : "ویدئو"} جدید
          </Button>
        </div>

        {activeTab === "UPLOAD_FROM_GALLERY" ? (
          <UploadMediaFromGallery
            type={type}
            onFilesSelected={handleFilesSelected}
          />
        ) : (
          <UploadNewMedia
            onClose={() => {}}
            type={type}
            onFilesSelected={handleFilesSelected}
          />
        )}
      </div>
    </div>
  );
};

export default UploadMediaModal;
