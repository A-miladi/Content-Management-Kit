import React from "react";
import { FontData } from "./TitleBlock";
import toast from "react-hot-toast";

/**
 * Button component props
 */
export interface ButtonProps {
  text: string;
  link: string;
  textColor: string;
  backgroundColor: string;
  fontBox: string; // JSON string containing font properties
  borderRadius: string;
  isFullWidth: boolean | string;
}

/**
 * Parse font data from JSON string
 */
const parseFontData = (fontBoxStr: string): FontData => {
  try {
    return JSON.parse(fontBoxStr) as FontData;
  } catch (error) {
    // Fallback to default values
    toast.error(error);
    return {
      fontFamily: "var(--font-iranSans), sans-serif",
      fontSize: "16px",
      fontWeight: "400",
    };
  }
};

/**
 * Button component
 *
 * A customizable button with hover effects and link functionality.
 */
export const Button: React.FC<ButtonProps> = ({
  text,
  link,
  textColor,
  backgroundColor,
  fontBox,
  borderRadius,
  isFullWidth,
}) => {
  // Parse font data from JSON string
  const { fontFamily, fontSize, fontWeight } = parseFontData(fontBox);
  const fullWidth = isFullWidth === true || isFullWidth === "true";

  return (
    <div
      style={{
        padding: "16px",
        textAlign: "center",
        direction: "rtl",
      }}
    >
      <a
        href={link}
        style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor,
          color: textColor,
          borderRadius,
          fontSize,
          fontFamily,
          fontWeight,
          textDecoration: "none",
          cursor: "pointer",
          width: fullWidth ? "100%" : "auto",
          textAlign: "center",
          border: "none",
          transition: "opacity 0.2s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.opacity = "0.9")}
        onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
      >
        {text}
      </a>
    </div>
  );
};

export default Button;
