import React from "react";
import toast from "react-hot-toast";

/**
 * Font data interface
 */
export interface FontData {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
}

/**
 * Title Block component props
 */
export interface TitleBlockProps {
  title: string;
  textColor: string;
  backgroundColor: string;
  fontBox: string; // JSON string containing font properties
  textAlign: "right" | "left" | "center";
}

/**
 * Parse font data from JSON string
 */
const parseFontData = (fontBoxStr: string): FontData => {
  try {
    return JSON.parse(fontBoxStr) as FontData;
  } catch (e) {
    toast.error(e);
    // Fallback to default values
    return {
      fontFamily: "var(--font-iranSans), sans-serif",
      fontSize: "32px",
      fontWeight: "700",
    };
  }
};

/**
 * Title Block component
 *
 * A block for displaying a title with custom styling.
 */
export const TitleBlock: React.FC<TitleBlockProps> = ({
  title,
  textColor,
  backgroundColor,
  fontBox,
  textAlign,
}) => {
  const { fontFamily, fontSize, fontWeight } = parseFontData(fontBox);

  return (
    <div
      style={{
        padding: "40px",
        backgroundColor,
        direction: "rtl",
      }}
    >
      <h1
        style={{
          color: textColor,
          fontSize,
          fontFamily,
          fontWeight,
          textAlign,
          margin: 0,
        }}
      >
        {title}
      </h1>
    </div>
  );
};

export default TitleBlock;
