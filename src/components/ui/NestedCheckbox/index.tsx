import React, { useState, useCallback, memo } from "react";
import Checkbox from "../CheckBox";
import TickLine from "../Icons/TickLine";

type Category = {
  id: string;
  name: string;
  checked: boolean;
  children: Category[];
};

interface NestedCheckboxProps {
  categories: Category[];
  onCategoryChange: (categoryId: string, checked: boolean) => void;
  className?: string;
}

const NestedCheckbox: React.FC<NestedCheckboxProps> = memo(
  ({ categories, onCategoryChange, className = "" }) => {
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
      new Set()
    );

    const toggleExpand = useCallback((categoryId: string) => {
      setExpandedCategories((prev) => {
        const newExpanded = new Set(prev);
        if (newExpanded.has(categoryId)) {
          newExpanded.delete(categoryId);
        } else {
          newExpanded.add(categoryId);
        }
        return newExpanded;
      });
    }, []);

    const handleCheckboxChange = useCallback(
      (categoryId: string, checked: boolean) => {
        onCategoryChange(categoryId, checked);
      },
      [onCategoryChange]
    );

    const renderCategory = useCallback(
      (category: Category, level: number = 0) => {
        const hasChildren = category.children.length > 0;
        const isExpanded = expandedCategories.has(category.id);

        return (
          <div key={category.id} className="flex flex-col w-full">
            <div
              className={`flex w-full items-center gap-2 ${className}`}
              style={{ marginRight: `${level * 20}px` }}
            >
              <Checkbox
                className="text-sm text-neutral-700 font-normal"
                checked={category.checked}
                onChange={(e) => {
                  handleCheckboxChange(category.id, e.target.checked);
                  if (hasChildren) {
                    toggleExpand(category.id);
                  }
                }}
                label={category.name}
                icon={<TickLine color="white" size={20} />}
              />
              {hasChildren && (
                <button
                  onClick={() => toggleExpand(category.id)}
                  className="text-neutral-500 hover:text-neutral-700"
                >
                  {isExpanded ? "−" : "+"}
                </button>
              )}
            </div>
            {hasChildren && isExpanded && (
              <div className="mt-2">
                {category.children.map((child) =>
                  renderCategory(child, level + 1)
                )}
              </div>
            )}
          </div>
        );
      },
      [expandedCategories, className, handleCheckboxChange, toggleExpand]
    );

    return (
      <div className="flex flex-col gap-2">
        {categories.map((category) => renderCategory(category))}
      </div>
    );
  }
);

NestedCheckbox.displayName = "NestedCheckbox";

export default NestedCheckbox;
