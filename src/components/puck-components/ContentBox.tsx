import React from "react";
import { FontData } from "./TitleBlock";
import toast from "react-hot-toast";

/**
 * Content Box component props
 */
export interface ContentBoxProps {
  title: string;
  content: string;
  backgroundColor: string;
  borderColor: string;
  fontBox: string; // JSON string containing font properties
  borderRadius: string;
  padding: string;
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
 * Content Box component
 *
 * A box containing a title and content with custom styling.
 */
export const ContentBox: React.FC<ContentBoxProps> = ({
  title,
  content,
  backgroundColor,
  borderColor,
  fontBox,
  borderRadius,
  padding,
}) => {
  // Parse font data from JSON string
  const { fontFamily, fontSize, fontWeight } = parseFontData(fontBox);

  return (
    <div
      style={{
        padding: "16px",
        direction: "rtl",
      }}
    >
      <div
        style={{
          backgroundColor,
          borderRadius,
          border: `1px solid ${borderColor}`,
          padding,
          boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
        }}
      >
        <h3
          style={{
            margin: "0 0 16px 0",
            fontFamily,
            fontSize,
            fontWeight,
            color: "#333",
          }}
        >
          {title}
        </h3>
        <p
          style={{
            margin: 0,
            fontFamily,
            fontSize: parseInt(fontSize) * 0.875 + "px", // slightly smaller than title
            fontWeight,
            lineHeight: "1.6",
            color: "#444",
          }}
        >
          {content}
        </p>
      </div>
    </div>
  );
};

export default ContentBox;
