import React, { ChangeEvent, useState } from "react";
import TextInput from "@/components/ui/TextInput";
import AIIcon from "@/components/ui/Icons/AIIcon";
import AIPromptModal from "@/components/ui/AIPromptModal";
import { generateContent } from "@/services/aiService";
import { createPortal } from "react-dom";
import { CustomField } from "@measured/puck";
import toast from "react-hot-toast";

/**
 * Props for TextInputWithAI component
 */
export type TextInputWithAIProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  id?: string;
  field?: CustomField<string>;
};

/**
 * A text input component with AI generation capability for Puck CMS
 */
export const TextInputWithAI: React.FC<TextInputWithAIProps> = ({
  name,
  value,
  onChange,
  label,
  id,
}) => {
  // State for showing the AI prompt modal
  const [showAIPromptModal, setShowAIPromptModal] = useState(false);

  // Function to handle AI prompt submission
  const handleAIPromptSubmit = async (prompt: string) => {
    try {
      // Use the AI service to generate content
      const aiGeneratedText = await generateContent(prompt);

      // Update the field value
      onChange(aiGeneratedText);

      // Close the modal
      setShowAIPromptModal(false);
    } catch (error) {
      toast.error(error);
      alert("خطا در تولید محتوا. لطفا دوباره تلاش کنید.");
    }
  };

  // Handle text input changes
  const handleInputChange = (e: ChangeEvent<HTMLInputElement> | string) => {
    if (typeof e === "string") {
      onChange(e);
    } else {
      onChange(e.currentTarget.value);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <div className="flex justify-between w-full  gap-2">
        <TextInput
          name={name}
          value={value}
          onChange={handleInputChange}
          label={label}
          id={id}
          className="border w-full h-10 rounded-lg text-neutral-100 font-sans"
          labelClassName="text-neutral-300 text-sm font-normal font-sans mb-1"
        />
        <button
          type="button"
          onClick={() => setShowAIPromptModal(true)}
          className=" rounded absolute left-4 hover:bg-gray-200 transition-colors self-start items-center flex border border-primary-700 "
          title="تولید محتوا با هوش مصنوعی"
        >
          <AIIcon className="text-primary-400" />

          <span className="text-primary-500 text-xs">Ai</span>
        </button>
      </div>

      {/* AI Prompt Modal - using portal to render at root level */}
      {showAIPromptModal &&
        createPortal(
          <AIPromptModal
            isOpen={showAIPromptModal}
            onClose={() => setShowAIPromptModal(false)}
            onSubmit={handleAIPromptSubmit}
            initialPrompt=""
          />,
          document.body
        )}
    </div>
  );
};
