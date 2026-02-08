import React from "react";
import { FontData } from "./TitleBlock";
import toast from "react-hot-toast";

/**
 * Simple Text component props
 */
export interface SimpleTextProps {
  content: string;
  textColor: string;
  backgroundColor: string;
  fontBox: string; // JSON string containing font properties
  padding: string;
  textAlign: "right" | "left" | "center";
}

/**
 * Parse font data from JSON string
 */
const parseFontData = (fontBoxStr: string): FontData => {
  try {
    return JSON.parse(fontBoxStr) as FontData;
  } catch (e) {
    // Fallback to default values
    toast.error(e);
    return {
      fontFamily: "var(--font-iranSans), sans-serif",
      fontSize: "16px",
      fontWeight: "400",
    };
  }
};

/**
 * Simple Text component
 *
 * A block for displaying text with custom styling.
 */
export const SimpleText: React.FC<SimpleTextProps> = ({
  content,
  textColor,
  backgroundColor,
  fontBox,
  padding,
  textAlign,
}) => {
  // Parse font data from JSON string
  const { fontFamily, fontSize, fontWeight } = parseFontData(fontBox);

  return (
    <div
      style={{
        padding,
        backgroundColor,
        direction: "rtl",
      }}
    >
      <p
        style={{
          color: textColor,
          fontSize,
          fontFamily,
          fontWeight,
          textAlign,
          lineHeight: "1.6",
          margin: 0,
        }}
      >
        {content}
      </p>
    </div>
  );
};

export default SimpleText;
