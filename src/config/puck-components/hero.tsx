import React from "react";
import { ComponentConfig, CustomField } from "@measured/puck";
import { Hero } from "../../components/puck-components";
import { PuckComponentProps } from "./types";
import { ColorBoxField } from "@/components/puck-fields";
import Image from "next/image";

// Default placeholder image path
const DEFAULT_IMAGE_PATH = "/assets/images/back.webp";

/**
 * Hero Slider component configuration
 *
 * This configuration defines the editable properties of the Hero slider component.
 * The slider supports:
 * - Multiple slides with separate desktop and mobile images
 * - Configurable auto-scroll interval
 * - Customizable border radius
 * - Optional control buttons with different positioning options
 * - Custom background color for control buttons
 */
export const heroConfig: ComponentConfig<
  PuckComponentProps["HeroSliderBlock"]
> = {
  label: "اسلایدر هیرو",
  fields: {
    slides: {
      type: "array",
      label: "اسلایدها",
      defaultItemProps: {
        desktopSrc: DEFAULT_IMAGE_PATH,
        mobileSrc: DEFAULT_IMAGE_PATH,
        alt: "اسلاید جدید",
      },
      arrayFields: {
        desktopSrc: {
          type: "custom",
          label: "تصویر دسکتاپ (نسبت ۱۶:۹)",
          render: ({ value, onChange }) => {
            return (
              <div className="flex flex-col space-y-2">
                {value && (
                  <div className="relative w-full h-32 bg-gray-100 rounded-md overflow-hidden">
                    <img
                      src={value}
                      alt="Preview"
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    // Create a file input and trigger it
                    const input = document.createElement("input");
                    input.type = "file";
                    input.accept = "image/*";
                    input.onchange = (e: Event) => {
                      const target = e.target as HTMLInputElement;
                      if (target && target.files && target.files[0]) {
                        const file = target.files[0];
                        // Read the file and convert to data URL
                        const reader = new FileReader();
                        reader.onload = (readerEvent) => {
                          const result = readerEvent.target?.result;
                          if (typeof result === "string") {
                            onChange(result);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    };
                    input.click();
                  }}
                  className="py-2 px-2 font-sans bg-blue-500 text-white text-[10px] rounded-md"
                >
                  {value ? "تغییر تصویر دسکتاپ" : "آپلود تصویر دسکتاپ"}
                </button>
                {value && (
                  <button
                    type="button"
                    onClick={() => onChange(DEFAULT_IMAGE_PATH)}
                    className="py-2 px-2 font-sans text-[10px] bg-red-500 text-white rounded-md"
                  >
                    حذف تصویر
                  </button>
                )}
              </div>
            );
          },
        },
        mobileSrc: {
          type: "custom",
          label: "تصویر موبایل (نسبت ۴:۳)",
          render: ({ value, onChange }) => {
            return (
              <div className="flex flex-col space-y-2">
                {value && (
                  <div className="relative w-full h-32 bg-gray-100 rounded-md overflow-hidden">
                    <Image
                      width={800}
                      height={800}
                      src={value}
                      alt="Preview"
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    // Create a file input and trigger it
                    const input = document.createElement("input");
                    input.type = "file";
                    input.accept = "image/*";
                    input.onchange = (e: Event) => {
                      const target = e.target as HTMLInputElement;
                      if (target && target.files && target.files[0]) {
                        const file = target.files[0];
                        // Read the file and convert to data URL
                        const reader = new FileReader();
                        reader.onload = (readerEvent) => {
                          const result = readerEvent.target?.result;
                          if (typeof result === "string") {
                            onChange(result);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    };
                    input.click();
                  }}
                  className="py-2 px-4 bg-blue-500 text-white rounded-md"
                >
                  {value ? "تغییر تصویر موبایل" : "آپلود تصویر موبایل"}
                </button>
                {value && (
                  <button
                    type="button"
                    onClick={() => onChange(DEFAULT_IMAGE_PATH)}
                    className="py-2 px-4 bg-red-500 text-white rounded-md"
                  >
                    حذف تصویر
                  </button>
                )}
              </div>
            );
          },
        },
        alt: {
          type: "text",
          label: "متن جایگزین",
        },
      },
    },
    interval: {
      type: "number",
      label: "فاصله زمانی اسلاید (میلی‌ثانیه)",
    },
    borderRadius: {
      type: "text",
      label: "گردی لبه‌ها",
    },
    showControls: {
      type: "radio",
      label: "نمایش دکمه‌های کنترل",
      options: [
        { label: "بله", value: "true" },
        { label: "خیر", value: "false" },
      ],
    },
    controlsPosition: {
      type: "select",
      label: "موقعیت دکمه‌های کنترل",
      options: [
        { label: "پایین راست", value: "bottom-right" },
        { label: "پایین چپ", value: "bottom-left" },
        { label: "پایین وسط", value: "bottom-center" },
        { label: "وسط راست", value: "middle-right" },
        { label: "وسط چپ", value: "middle-left" },
      ],
    },
    controlsBgColor: {
      type: "custom",
      label: "رنگ پس زمینه دکمه‌های کنترل",
      render: (props) => {
        const { name, value, onChange, field } = props;
        return (
          <ColorBoxField
            name={name}
            value={value ?? "#F5F5F5"}
            onChange={onChange}
            field={field as CustomField<string>}
            label="رنگ پس زمینه"
            id={`field-${name}`}
          />
        );
      },
    },
  },
  defaultProps: {
    slides: [
      {
        desktopSrc: DEFAULT_IMAGE_PATH,
        mobileSrc: DEFAULT_IMAGE_PATH,
        alt: "اسلاید نمونه 1",
      },
      {
        desktopSrc: DEFAULT_IMAGE_PATH,
        mobileSrc: DEFAULT_IMAGE_PATH,
        alt: "اسلاید نمونه 2",
      },
    ],
    interval: 5000,
    borderRadius: "0.5rem",
    showControls: true,
    controlsPosition: "bottom-right",
    controlsBgColor: "#F5F5F5",
  },
  render: (props: PuckComponentProps["HeroSliderBlock"]) => <Hero {...props} />,
};
