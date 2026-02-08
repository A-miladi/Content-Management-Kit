import React, { useState, useEffect } from "react";
import { CustomField } from "@measured/puck";
import Dropdown from "@/components/ui/DropDown";
import Slider from "@/components/ui/Slider";
import toast from "react-hot-toast";

/**
 * Font family options for the UI
 */
export const fontFamilyOptions = [
  { label: "ایران سنس", value: "var(--font-iranSans), sans-serif" },
  { label: "مربع", value: "var(--font-morabba), serif" },
];

/**
 * Font weight options
 */
export const fontWeightOptions = [
  { label: "معمولی", value: "400" },
  { label: "متوسط", value: "500" },
  { label: "ضخیم", value: "700" },
];

/**
 * Font data structure
 */
export interface FontData {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
}

/**
 * Props interface for the FontBoxField component
 */
export interface FontBoxFieldProps {
  name: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  field: CustomField<string>;
  id: string;
}

/**
 * Parse font data from a JSON string or use defaults
 */
const parseFontData = (value: string): FontData => {
  try {
    // Try to parse as JSON
    return JSON.parse(value) as FontData;
  } catch (e) {
    toast.error(e);
    // If it's not JSON, it's probably a legacy fontFamily or fontSize string
    if (value.includes("px")) {
      // It's a fontSize
      return {
        fontSize: value,
        fontFamily: "var(--font-iranSans), sans-serif",
        fontWeight: "400",
      };
    } else {
      // It's a fontFamily
      return {
        fontSize: "16px",
        fontFamily: value || "var(--font-iranSans), sans-serif",
        fontWeight: "400",
      };
    }
  }
};

/**
 * FontBoxField - A unified font control component handling all font properties
 */
export const FontBoxField: React.FC<FontBoxFieldProps> = ({
  label = "تنظیمات فونت",
  value,
  onChange,
}) => {
  // Parse initial font data from value
  const defaultFontData: FontData = {
    fontSize: "16px",
    fontFamily: "var(--font-iranSans), sans-serif",
    fontWeight: "400",
  };

  // Initialize font data
  const [fontData, setFontData] = useState<FontData>(
    value ? parseFontData(value) : defaultFontData
  );

  // Update component when value prop changes
  useEffect(() => {
    if (value) {
      try {
        setFontData(parseFontData(value));
      } catch (e) {
        toast.error(e);
        // Invalid value, keep current state
      }
    }
  }, [value]);

  // Handle font size change (slider)
  const handleFontSizeChange = (newSize: number) => {
    const newFontData = { ...fontData, fontSize: `${newSize}px` };
    setFontData(newFontData);
    onChange(JSON.stringify(newFontData));
  };

  // Handle font family change (dropdown)
  const handleFontFamilyChange = (fontFamily: string) => {
    const newFontData = { ...fontData, fontFamily };
    setFontData(newFontData);
    onChange(JSON.stringify(newFontData));
  };

  // Handle font weight change (dropdown)
  const handleFontWeightChange = (fontWeight: string) => {
    const newFontData = { ...fontData, fontWeight };
    setFontData(newFontData);
    onChange(JSON.stringify(newFontData));
  };

  // Get numeric font size from string
  const getFontSizeValue = () => {
    if (fontData.fontSize.includes("px")) {
      return parseInt(fontData.fontSize.replace("px", "") || "16");
    }
    return 16;
  };

  return (
    <div className="rounded-md rtl">
      <h4 className="m-0 mb-3 text-sm font-medium text-neutral-100 font-sans">
        {label}
      </h4>

      {/* Font Family Dropdown */}
      <div className="mb-4 font-sans">
        <Dropdown
          options={fontFamilyOptions}
          onChange={handleFontFamilyChange}
          label="نوع فونت"
          defaultValue={fontData.fontFamily}
          placeholder="انتخاب فونت"
          className="bg-neutral-800 border-neutral-700 font-sans"
        />
      </div>

      {/* Font Weight Dropdown */}
      <div className="mb-4 font-sans">
        <Dropdown
          options={fontWeightOptions}
          onChange={handleFontWeightChange}
          label="وزن فونت"
          defaultValue={fontData.fontWeight}
          placeholder="انتخاب وزن"
          className="bg-neutral-800 border-neutral-700"
        />
      </div>

      {/* Font Size Slider */}
      <Slider
        min={16}
        max={64}
        step={4}
        value={getFontSizeValue()}
        onChange={handleFontSizeChange}
        label="اندازه فونت"
        valueDisplay={fontData.fontSize}
        className="mb-4"
      />
    </div>
  );
};

export default FontBoxField;
