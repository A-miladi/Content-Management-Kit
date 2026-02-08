import CodeEditorModal from "@/components/ui/CodeEditorModal";
import React, { useState } from "react";
import CodeEditorIcon from "../ui/Icons/CodeEditorIcon";
import { CustomField } from "@measured/puck";

interface HtmlEditorFieldProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  field: CustomField<string>;
  label: string;
  id?: string;
}

export const HtmlEditorField: React.FC<HtmlEditorFieldProps> = ({
  value,
  onChange,
  label,
}) => {
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleOpenEditor = () => {
    setIsEditorOpen(true);
  };

  const handleSaveHtml = (newHtml: string) => {
    onChange(newHtml);
    setIsEditorOpen(false);
  };

  return (
    <div className="flex flex-col w-full font-sans">
      <label className="font-sans text-xs text-neutral-300 mb-1">{label}</label>

      <div className="text-[10px] text-neutral-100 mb-2 p-2 bg-neutral-900 rounded-s">
        <p className="my-1">
          نکته: از
          <code className="bg-gray-800 px-1 py-1 rounded-sm  text-white mx-2">
            class
          </code>
          <br />
          استفاده کنید نه
          <code className="bg-gray-800 px-1 py-1 rounded-sm  text-white mx-2">
            className
          </code>
        </p>
      </div>

      <button
        onClick={handleOpenEditor}
        className="bg-primary-200 mt-2 border-2 border-primary-900 text-primary-900 rounded-sm py-1 text-xs w-full hover:bg-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
      >
        <span className="flex items-center justify-center gap-2">
          <CodeEditorIcon color="#07744E" />
          ویرایشگر کد کلیک کنید
        </span>
      </button>

      <CodeEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        initialCode={value}
        onSave={handleSaveHtml}
      />
    </div>
  );
};

export default HtmlEditorField;
