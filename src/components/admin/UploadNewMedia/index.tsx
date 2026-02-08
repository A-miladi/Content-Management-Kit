"use client";
import Button from "@/components/ui/Button";
import { API_URL } from "@/constants/api";
import usePost from "@/hooks/usePost";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { FC, useState } from "react";
import UploadMedia from "../UploadMedia";
import { UploadMediaRes } from "@/services/media";

interface UploadNewMediaProps {
  type: "image" | "video";
  onClose: () => void;
  onFilesSelected: (files: File[]) => void;
}

const UploadNewMedia: FC<UploadNewMediaProps> = ({
  type,
  onClose,
  onFilesSelected,
}) => {
  const { webInfo } = useWebInfoStore();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const { execute, loading } = usePost<UploadMediaRes, FormData>(
    `${API_URL.Media.uploadMedia}/${webInfo.id}`
  );

  const handleFileSelection = (files: File[]) => {
    setSelectedFiles(files);
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    try {
      const formData = new FormData();
      formData.append("file", selectedFiles[0]);

      // Upload the file
      await execute(formData);

      // Notify parent of the selected files
      onFilesSelected(selectedFiles);

      // Close the modal
      onClose();
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between">
      <div className="w-full flex-1">
        <UploadMedia
          type={type}
          onFilesSelected={handleFileSelection}
          multiple={false} // Typically for new uploads we do one at a time
        />
      </div>
      <Button
        loading={loading}
        disabled={selectedFiles.length === 0}
        className="w-full h-10 font-medium text-base rounded-lg"
        onClick={handleUpload}
      >
        آپلود {type === "image" ? "تصویر" : "ویدئو"} جدید
      </Button>
    </div>
  );
};

export default UploadNewMedia;
