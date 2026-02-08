"use client";
import Gallery from "@/components/ui/Icons/Gallery";
import Video from "@/components/ui/Icons/Video";
import { useState } from "react";
import UploadMediaModal from "../../UploadMediaModal";
import Button from "@/components/ui/Button";
import Close from "@/components/ui/Icons/Close";

function AddVideoAndPhoto() {
  const [openUploadModal, setOpenUploadModal] = useState(false);
  const [mediaType, setMediaType] = useState<"image" | "video">("image");
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);

  const openModal = (type: "image" | "video") => {
    setMediaType(type);
    setOpenUploadModal(true);
  };

  const handleMediaSelected = (files: File[]) => {
    if (mediaType === "image") {
      setSelectedImages((prev) => [...prev, ...files]);
    } else {
      // Only allow one video
      setSelectedVideo(files[0]);
    }
    setOpenUploadModal(false);
  };

  const removeImage = (index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="w-full flex flex-col items-center gap-10 relative">
      {/* Images Section */}
      <div className="w-full px-8 py-5 flex flex-col gap-4">
        <p className="border-b border-dashed pb-4">
          تصاویر محصول خود را بارگذاری کنید
        </p>

        {selectedImages.length > 0 ? (
          <>
            {selectedImages.length < 20 && (
              <div
                onClick={() => openModal("image")}
                className="relative w-full flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 text-neutral-950 p-4 h-32"
              >
                <Gallery color="#B0B0B0" size={32} />
                <p className="mt-2 text-xs font-medium">افزودن تصویر بیشتر</p>
              </div>
            )}
          </>
        ) : (
          <div
            onClick={() => openModal("image")}
            className="relative w-full flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 text-neutral-950 py-8"
          >
            <Gallery color="#B0B0B0" size={64} className="hidden lg:flex" />
            <p className="hidden lg:flex mt-2 text-xs font-medium lg:text-lg">
              افزودن تصویر
            </p>
          </div>
        )}

        <p className="text-xs text-neutral-500 font-normal">
          حداکثر حجم فایل تصویر 5.5MB و ویدئو 50MB است. برای هر محصول 20 تصویر و
          1 ویدئو میتوانید بارگذاری کنید.
        </p>
        <div className="w-full flex gap-4">
          {selectedImages.map((file, index) => (
            <div
              key={index}
              className="relative border group flex w-28 h-28 items-center justify-center rounded-lg"
            >
              <img
                src={URL.createObjectURL(file)}
                alt={`Product Image ${index + 1}`}
                className="w-24 h-24 object-cover"
              />
              <Button
                onClick={() => removeImage(index)}
                className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 text-white rounded-md  flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Close color="white" size={16} />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="w-1/3 h-[1px] bg-neutral-100" />

      {/* Video Section */}
      <div className="w-full px-8 py-5 flex flex-col gap-4">
        <p className="border-b border-dashed pb-4">
          ویدئو محصول خود را بارگذاری کنید
        </p>

        {selectedVideo ? (
          <div className="relative group">
            <video
              src={URL.createObjectURL(selectedVideo)}
              className="w-full h-64 object-cover rounded-lg"
              controls
            />
            <Button
              onClick={removeVideo}
              className="absolute top-0.5 right-0.5 p-0.5 bg-red-600 text-white rounded-md  flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Close color="white" size={16} />
            </Button>
          </div>
        ) : (
          <div
            onClick={() => openModal("video")}
            className="relative flex w-full cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-neutral-300 text-neutral-950 py-8"
          >
            <Video color="#B0B0B0" size={64} className="hidden lg:flex" />
            <p className="hidden lg:flex mt-2 text-xs font-medium lg:text-lg">
              افزودن ویدئو
            </p>
          </div>
        )}

        <p className="text-xs text-neutral-500 font-normal">
          حداکثر حجم فایل تصویر 5.5MB و ویدئو 50MB است. برای هر محصول 20 تصویر و
          1 ویدئو میتوانید بارگذاری کنید.
        </p>
      </div>

      {openUploadModal && (
        <UploadMediaModal
          type={mediaType}
          onClose={() => setOpenUploadModal(false)}
          onFilesSelected={handleMediaSelected}
        />
      )}
    </div>
  );
}

export default AddVideoAndPhoto;
