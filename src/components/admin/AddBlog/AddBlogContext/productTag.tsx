import Button from "@/components/ui/Button";
import Close from "@/components/ui/Icons/Close";
import TextInput from "@/components/ui/TextInput";
import React, { useState } from "react";

export default function ProductTag() {
  const [inputValue, setInputValue] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleAddTags = () => {
    // Split by comma and trim whitespace from each tag
    const newTags = inputValue
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0); // Remove empty tags

    if (newTags.length > 0) {
      setTags([...tags, ...newTags]);
      setInputValue(""); // Clear input after adding
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddTags();
    }
  };

  const removeTag = (indexToRemove: number) => {
    setTags(tags.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="w-full flex flex-col">
      <p className="pr-1">تگ محصولات</p>
      <div className="w-full flex gap-2 pt-4">
        <TextInput
          parent="w-full"
          className="w-full h-10 border text-neutral-950"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="تگ ها را با کاما جدا کنید"
        />
        <Button
          className="w-20 h-10 p-0 text-sm font-medium"
          onClick={handleAddTags}
        >
          افزودن
        </Button>
      </div>
      <p className="text-xs text-neutral-500 pr-1 py-2">
        برچسب‌ها را با کاما از هم جدا کنید
      </p>

      {/* Display tags */}
      <div className="flex flex-wrap gap-2 mt-2">
        {tags.map((tag, index) => (
          <div
            key={index}
            className="flex items-center bg-primary-100 justify-center rounded-lg px-3 py-1 text-sm text-primary-700 gap-2"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="h-4 w-4 pb-0.5 flex items-center justify-center"
            >
              <Close size={16} color="#019460" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
