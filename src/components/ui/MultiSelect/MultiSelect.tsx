import useOutsideClick from "@/hooks/useOutsideClick";
import { cn } from "@/utils";
import { FC, useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import Button from "../Button";
import ArrowDown from "../Icons/ArrowDown";
import Plus from "../Icons/Plus";
import ToolTip from "@/components/ToolTip";

export type Option = {
  value: string;
  label: string;
};

type MultiSelectProps = {
  options: Option[];
  selectedValues?: string[];
  defaultValue?: string[];
  onChange: (selectedOptions: Option[]) => void;
  label?: string;
  labelClassName?: string;
  placeholder?: string;
  isCustomAdd?: boolean;
  className?: string;
  disabled?: boolean;
  loading?: boolean;
  required?: boolean;
  errorMessage?: string;
  emptyActionLabel?: string;
  onEmptyAction?: () => void;
  tooltipDescription?: string;
  showTooltip?: boolean;
  tooltipClassName?: string;
  setShowContent?: (value: boolean) => void;
  showContent?: boolean;
};

const MultiSelect: FC<MultiSelectProps> = ({
  options: initialOptions,
  selectedValues: externalSelectedValues = [],
  defaultValue = [],
  onChange,
  label,
  labelClassName = "",
  placeholder = "Select items...",
  isCustomAdd = false,
  className = "",
  disabled = false,
  loading = false,
  required = false,
  errorMessage,
  emptyActionLabel,
  onEmptyAction,
  showTooltip,
  tooltipDescription,
  tooltipClassName,
  setShowContent,
  showContent = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [options, setOptions] = useState<Option[]>(initialOptions || []);
  const [internalSelectedValues, setInternalSelectedValues] = useState<
    string[]
  >(externalSelectedValues.length > 0 ? externalSelectedValues : defaultValue);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update options when initialOptions change

  useOutsideClick(containerRef as React.RefObject<HTMLElement>, () =>
    setIsOpen(false)
  );

  const selectedOptions = options.filter((option) =>
    internalSelectedValues.includes(option.value)
  );

  const toggleDropdown = () => {
    if (!disabled && !loading) {
      setIsOpen((prev) => !prev);
      if (!isOpen) {
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    }
  };

  const handleOptionSelect = (option: Option) => {
    const isSelected = internalSelectedValues.includes(option.value);
    let newSelectedValues: string[];

    if (isSelected) {
      newSelectedValues = internalSelectedValues.filter(
        (value) => value !== option.value
      );
    } else {
      newSelectedValues = [...internalSelectedValues, option.value];
    }

    setInternalSelectedValues(newSelectedValues);
    const newSelectedOptions = options.filter((opt) =>
      newSelectedValues.includes(opt.value)
    );
    onChange(newSelectedOptions);
    setInputValue("");
    inputRef.current?.focus();
  };

  const addNewItem = () => {
    if (!inputValue.trim()) return;

    const exists = options.some(
      (opt) => opt.label.toLowerCase() === inputValue.trim().toLowerCase()
    );

    if (!exists) {
      const newOption: Option = {
        value: `custom-${inputValue.trim().toLowerCase().replace(/\s+/g, "-")}`,
        label: inputValue.trim(),
      };

      setOptions((prev) => [...prev, newOption]);
      const newSelectedValues = [...internalSelectedValues, newOption.value];
      setInternalSelectedValues(newSelectedValues);
      onChange([...selectedOptions, newOption]);
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault();
      if (isCustomAdd) {
        addNewItem();
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (!isOpen && e.target.value) {
      setIsOpen(true);
    }
  };

  const removeOption = (e: React.MouseEvent, option: Option) => {
    e.stopPropagation();
    const newSelectedValues = internalSelectedValues.filter(
      (value) => value !== option.value
    );
    setInternalSelectedValues(newSelectedValues);
    const newSelectedOptions = selectedOptions.filter(
      (item) => item.value !== option.value
    );
    onChange(newSelectedOptions);
    inputRef.current?.focus();
  };

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(inputValue.toLowerCase())
  );
  useEffect(() => {
    setOptions(initialOptions || []);
  }, [initialOptions]);
  useEffect(() => {
    if (externalSelectedValues.length > 0) {
      setInternalSelectedValues(externalSelectedValues);
    }
  }, [externalSelectedValues]);
  useEffect(() => {
    if (externalSelectedValues.length === 0 && defaultValue.length > 0) {
      setInternalSelectedValues(defaultValue);
      const defaultSelectedOptions = initialOptions.filter((option) =>
        defaultValue.includes(option.value)
      );
      if (defaultSelectedOptions.length > 0) {
        onChange(defaultSelectedOptions);
      }
    }
  }, [defaultValue, initialOptions, onChange, externalSelectedValues]);
  if (loading) {
    return (
      <div className="w-full">
        {label && (
          <div className="flex items-center">
            <label
              className={`mb-3 pr-1 text-right text-sm font-medium text-black ${labelClassName}`}
            >
              {label}
              {required && <span className="text-red-500 text-xs mr-1">*</span>}
            </label>
          </div>
        )}
        <Skeleton className="w-full h-10 rounded-md" />
      </div>
    );
  }

  return (
    <div className="w-full relative">
      <div className="flex justify-between items-center">
        {label && (
          <div className="flex items-center">
            <label
              className={` pr-1 w-full text-right font-medium text-black ${emptyActionLabel ? "text-xs" : "text-sm"} ${labelClassName}`}
            >
              {label}
              {required && <span className="text-red-500 text-xs mr-1">*</span>}
            </label>
            {showTooltip && tooltipDescription && setShowContent && (
              <ToolTip
                description={tooltipDescription}
                setShowContent={setShowContent}
                showContent={showContent}
                className={tooltipClassName}
              />
            )}
          </div>
        )}

        {emptyActionLabel && (
          <Button
            type="button"
            onClick={onEmptyAction}
            className="bg-transparent text-primary-700 font-normal text-2xs  hover:text-primary-500"
          >
            <Plus color="currentColor" size={12} className="ml-1" />
            {emptyActionLabel}
          </Button>
        )}
      </div>

      <div ref={containerRef} className="relative mt-1">
        <div
          className={cn(
            "flex items-center justify-between px-2 border rounded-lg cursor-pointer",
            {
              "border-primary-700": isOpen,
              "border-neutral-100": !isOpen,
              "border-red-500": errorMessage,
              "opacity-50 cursor-not-allowed": disabled,
            },
            className
          )}
          onClick={toggleDropdown}
        >
          <div className="flex flex-wrap gap-2 items-center h-10 overflow-y-auto py-2">
            {selectedOptions.map((option) => (
              <span
                key={option.value}
                className="h-6 text-xs flex items-center justify-center p-1 bg-primary-50 border border-primary-200 text-primary-700 rounded-md"
              >
                {option.label}
                <Button
                  type="button"
                  className="mr-2 text-primary-700  hover:text-red-500 bg-transparent"
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                    removeOption(e, option)
                  }
                  disabled={disabled}
                >
                  ×
                </Button>
              </span>
            ))}
            <input
              ref={inputRef}
              type="text"
              className="flex-1 outline-none bg-transparent placeholder:text-neutral-500 text-xs"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={selectedOptions.length === 0 ? placeholder : ""}
              disabled={disabled}
            />
          </div>

          <div className="flex-shrink-0">
            <ArrowDown
              size={16}
              color="#000"
              className={`transform text-gray-400 transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
        {isOpen && (
          <ul className="absolute left-0 right-0 z-10 mt-1 p-2  bg-white shadow-custom_shadow rounded-lg flex flex-col gap-3 max-h-48 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <li className="p-2 text-gray-400 flex justify-center ">
                {isCustomAdd
                  ? "برای افزودن آیتم جدید، Enter را فشار دهید"
                  : inputValue
                    ? "هیچ گزینه‌ای پیدا نشد!"
                    : options.length === 0
                      ? "هیچ گزینه‌ای وجود ندارد"
                      : "هیچ گزینه‌ای پیدا نشد!"}
              </li>
            ) : (
              filteredOptions.map((option) => (
                <li
                  key={option.value}
                  className="p-2  rounded-md cursor-pointer hover:bg-gray-100 text-sm font-normal"
                  onClick={() => handleOptionSelect(option)}
                >
                  {option.label}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
      {errorMessage && (
        <p className="absolute -bottom-5 px-2 bg-white text-xs text-red-500">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default MultiSelect;
