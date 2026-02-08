import React from "react";
import { CustomField } from "@measured/puck";
import ColorBox from "@/components/ui/ColorBox";

/**
 * Props interface for the ColorBoxField component
 */
export interface ColorBoxFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  field: CustomField<string>;
  id: string;
}

/**
 * ColorBoxField - A custom field for Puck CMS that provides color selection functionality
 *
 * @param name - The field name
 * @param label - The display label for the field
 * @param value - The current color value
 * @param onChange - Callback function when color changes
 * @returns A Puck-compatible custom field component
 */
export const ColorBoxField: React.FC<ColorBoxFieldProps> = ({
  label,
  value,
  onChange,
}) => {
  return (
    <div className="rtl-color-box-wrapper">
      <ColorBox
        label={label}
        colorValue={value || "#000000"}
        onColorChange={(color) => {
          onChange(color);
        }}
      />
    </div>
  );
};

export default ColorBoxField;
