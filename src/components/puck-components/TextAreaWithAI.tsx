import React, { ChangeEvent, useState } from "react";
import AIIcon from "@/components/ui/Icons/AIIcon";
import AIPromptModal from "@/components/ui/AIPromptModal";
import { generateContent } from "@/services/aiService";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { CustomField } from "@measured/puck";

/**
 * Props for TextAreaWithAI component
 */

export type TextAreaWithAIProps = {
  name: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  id?: string;
  field?: CustomField<string>;
  rows?: number;
};

/**
 * A textarea component with AI generation capability for Puck CMS
 */
export const TextAreaWithAI: React.FC<TextAreaWithAIProps> = ({
  name,
  value,
  onChange,
  label,
  id,
  rows = 5,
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

  // Handle textarea input changes
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.currentTarget.value;
    onChange(newValue);
  };

  return (
    <div className="flex flex-col w-full">
      {label && (
        <label
          htmlFor={id}
          className="text-neutral-300 text-sm font-normal font-sans mb-1"
        >
          {label}
        </label>
      )}
      <div className="flex relative w-full">
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={handleChange}
          rows={rows}
          className="w-full p-3 rounded bg-gray-700 text-white border text-xs border-neutral-600 focus:outline-none focus:ring-2 focus:ring-primary-500 font-sans"
        />
        <button
          type="button"
          onClick={() => setShowAIPromptModal(true)}
          className="rounded absolute left-0 -top-6 hover:bg-gray-600 transition-colors items-center flex border border-primary-700 px-1"
          title="تولید محتوا با هوش مصنوعی"
        >
          <AIIcon className="text-primary-400" />
          <span className="text-primary-500 text-xs mr-1">Ai</span>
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
