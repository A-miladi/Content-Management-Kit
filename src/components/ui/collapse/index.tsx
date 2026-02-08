import React, { FC } from "react";
import ArrowDown from "../Icons/ArrowDown";
import { cn } from "@/utils";
interface ICollapseProps {
  isOpen?: boolean;
  toggleCollapse?: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}
export const Collapse: FC<ICollapseProps> = ({
  isOpen,
  toggleCollapse,
  title,
  children,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full flex items-center justify-center flex-col gap-3",
        className
      )}
      onClick={toggleCollapse}
    >
      <div className="w-full flex justify-between items-center">
        <p className="text-sm font-normal">{title}</p>
        <ArrowDown
          color="#B0B0B0"
          className={`${!isOpen ? "rotate-0" : "rotate-180"}`}
        />
      </div>
      {isOpen && children}
    </div>
  );
};
