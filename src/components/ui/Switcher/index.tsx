import { cn } from "@/utils";
import { useState } from "react";

interface ToggleSwitchProps {
  defaultOn?: boolean;
  onToggle?: () => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  color?: string;
}

export default function ToggleSwitch({
  defaultOn = false,
  onToggle,
  label,
  disabled,
  className,
  color = "#00BE77",
}: ToggleSwitchProps) {
  const [isOn, setIsOn] = useState(defaultOn);

  const handleToggle = () => {
    if (!disabled) setIsOn(!isOn);
    if (onToggle && !disabled) onToggle();
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 border-dashed border border-neutral-100 w-full rounded-lg px-2 py-2 justify-center",
        className
      )}
      dir="ltr"
    >
      <div
        onClick={handleToggle}
        style={{
          backgroundColor: isOn ? color : "#B0B0B0",
        }}
        className={cn(
          `relative inline-flex h-5 w-10 cursor-pointer items-center rounded-[40px] transition-colors duration-300 ease-in-out`
        )}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ease-in-out ${
            isOn ? " translate-x-[3px]" : "translate-x-[21px]"
          }`}
        />
      </div>
      {label && (
        <span
          className="text-xs text-right font-medium text-neutral-900 truncate"
          dir="rtl"
        >
          {label}
        </span>
      )}
    </div>
  );
}
