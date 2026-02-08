import { CustomField } from "@measured/puck";

/**
 * Field render props interface
 */
export interface FieldRenderProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  field: CustomField<string>;
}

/**
 * Component default props type
 */
export interface ComponentProps {
  [key: string]: unknown;
}

/**
 * Farsi components props
 */
export type PuckComponentProps = {
  HeadingBlock: {
    title: string;
    textColor: string;
    backgroundColor: string;
    fontBox: string;
    textAlign: "right" | "left" | "center";
  };
  TextAreaBlock: {
    content: string;
    textColor: string;
    backgroundColor: string;
    fontBox: string;
    padding: string;
    textAlign: "right" | "left" | "center";
  };
  ImageBlock: {
    src: string;
    alt: string;
    width: string;
    height: string;
    borderRadius: string;
  };
  ButtonBlock: {
    text: string;
    link: string;
    textColor: string;
    backgroundColor: string;
    fontBox: string;
    borderRadius: string;
    isFullWidth: boolean | string;
  };
  ContentBoxBlock: {
    title: string;
    content: string;
    backgroundColor: string;
    borderColor: string;
    fontBox: string;
    borderRadius: string;
    padding: string;
  };
  CodeEditorBlock: {
    htmlContent: string;
  };

  FlexBlock: {
    direction: "row" | "column" | "row-reverse" | "column-reverse";
    gap: string;
    justifyContent:
      | "flex-start"
      | "flex-end"
      | "center"
      | "space-between"
      | "space-around"
      | "space-evenly";
    alignItems: "flex-start" | "flex-end" | "center" | "stretch" | "baseline";
    wrap: "nowrap" | "wrap" | "wrap-reverse";
    backgroundColor: string;
    padding: string;
    borderRadius: string;
  };
  SpaceBlock: {
    height: string;
  };
  HeroSliderBlock: {
    slides: Array<{
      desktopSrc: string;
      mobileSrc: string;
      alt: string;
    }>;
    interval?: number;
    borderRadius?: string;
    showControls?: boolean;
    controlsPosition?:
      | "bottom-right"
      | "bottom-left"
      | "bottom-center"
      | "middle-right"
      | "middle-left";
    controlsBgColor?: string;
  };
  NavbarBlock: {
    logo: string;
    backgroundColor: string;
    textColor: string;
    menuItems: Array<{
      title: string;
      link: string;
    }>;
    showCategoryMenu: boolean;
    categoryTitle: string;
    showSearchIcon: boolean;
    showCartIcon: boolean;
    showUserIcon: boolean;
    userButtonText: string;
  };
  FooterBlock: {
    companyName: string;
    companyDescription: string;
    primaryColor: string;
    backgroundOpacity: string;
    textColor: string;
    quickLinks: Array<{
      label: string;
      link: string;
    }>;
    address: string;
    phoneNumbers: Array<{
      label: string;
      number: string;
    }>;
    socialLinks: Array<{
      type: "instagram" | "twitter" | "telegram" | "linkedin";
      link: string;
    }>;
    certifications: Array<{
      image: string;
      alt: string;
    }>;
    copyrightText: string;
  };
};
