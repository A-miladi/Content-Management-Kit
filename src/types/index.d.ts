import { CSSProperties } from "react";
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elem: string]: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
  color?: "primary" | "secondary";
  variant?: "contained" | "outlined";
  size?: "sm" | "lg";
  loading?: boolean;
  [rest: string];
};
export interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  style?: string;
  rotate?: boolean;
}
export type WidgetSettingsTypes = {
  navigateTo?: () => void;
  selectionSectionSize: string;
  showSectionSize: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  selectionSectionText: string;
  className: string;
  isShow: boolean;
};
export type LayoutPropsType = {
  editSection: ReactNode;
  showSection: ReactNode;
  selectionSection: ReactNode;
  widgetSettings: WidgetSettingsTypes;
};
export interface ISections {
  id: string;
  title: string;
  name: string;
  type: string;
  isPro: boolean;
  image: string;
  data: object;
  styles: Record<string, string>;
  userId: string;
  categoryId: string;
  websiteCategory: string;
  createdAt: string;
  updatedAt: string;
  pageId?: string | null;
}
export type ISectionStyle = CSSProperties;

export interface IUserInfo {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
  updatedAt: string;
  planId: string;
  tenantId: string;
}
type signupEvent = omit<
  IUserInfo,
  | "id"
  | "isVerified"
  | "role"
  | "plan"
  | "planExpiry"
  | "createdAt"
  | "updatedAt"
>;

export interface IAddItemBox {
  idx?: number;
  title: string;
  description: string;
  link: string;
}
export interface CheckboxProps {
  label?: string;
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  value?: string;
  checked?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}

export type IWebsiteCategory = "ECOMMERCE" | "COMPANY" | "PORTFOLIO";
export type ISectionType = "navbar" | "hero" | "footer" | "whyUs";

export interface IGetSectionsFilter {
  page: number;
  limit: number;
  categoryId?: string;
  isPro?: boolean;
  websiteCategory?: IWebsiteCategory;
  type?: string;
}
export interface IGetSectionData {
  status: number;
  message: string;
  data: IGetSectionsResponse;
}
export interface IGetSectionsResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  sections: ISections[];
}
export interface ISections {
  id: string | null;
  title: string;
  type: string;
  isPro: false;
  image: string;
  data: object;
  styles: object;
  websiteId: string;
  userId: null;
  categoryId: string;
  websiteCategory: IWebsiteCategory;
  createdAt: string;
  updatedAt: string;
  pageId: null;
}
export interface IGetSingleSection {
  status: number;
  message: string;
  data: ISingleData;
}
export interface ISingleData {
  categoryId: string;
  createdAt: string;
  data: object;
  id: string;
  image: string;
  isPro: false;
  pageId: null;
  styles: object;
  title: string;
  type: string;
  updatedAt: string;
  userId: string;
  websiteCategory: IWebsiteCategory;
  websiteId: string;
}
export interface IAddSection {
  title: string;
  type: string;
  isPro: boolean | undefined;
  image: string;
  websiteId?: string;
  data: object | string;
  styles: object | string;
  websiteCategory: IWebsiteCategory;
  categoryId: string;
}
export interface IBusinessCategory {
  status: number;
  message: string;
  data: IBusinessCategoryData[];
}
export interface IBusinessCategoryData {
  id: string;
  title: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface SectionProps {
  id: string;
  type: string;
  name: string;
  data?: Record<string>;
  styles?: Record<string>;
}
