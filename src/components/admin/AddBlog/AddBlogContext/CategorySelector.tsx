import React, { useState } from "react";
import NestedCheckbox from "@/components/ui/NestedCheckbox";

interface Category {
  id: string;
  name: string;
  checked: boolean;
  children?: Category[];
}

const mockCategories: Category[] = [
  {
    id: "1",
    name: "موبایل",
    checked: false,
    children: [
      {
        id: "1-1",
        name: "گوشی موبایل",
        checked: false,
      },
      {
        id: "1-2",
        name: "لوازم جانبی موبایل",
        checked: false,
        children: [
          {
            id: "1-2-1",
            name: "کیف و کاور",
            checked: false,
          },
          {
            id: "1-2-2",
            name: "محافظ صفحه",
            checked: false,
          },
        ],
      },
    ],
  },
  {
    id: "2",
    name: "شارژر",
    checked: false,
    children: [
      {
        id: "2-1",
        name: "شارژر موبایل",
        checked: false,
      },
      {
        id: "2-2",
        name: "پاوربانک",
        checked: false,
      },
    ],
  },
];

const CategorySelector = () => {
  const [categories, setCategories] = useState<Category[]>(mockCategories);

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    const updateCategory = (cats: Category[]): Category[] => {
      return cats.map((cat) => {
        // First update the current category if it matches
        const updatedCat = {
          ...cat,
          checked: cat.id === categoryId ? checked : cat.checked,
        };

        // Then recursively update children
        if (cat.children) {
          return {
            ...updatedCat,
            children: updateCategory(cat.children),
          };
        }

        return updatedCat;
      });
    };

    setCategories(updateCategory(categories));
  };

  return (
    <div className="w-full flex flex-col gap-4 border-b py-4">
      <p className="text-neutral-950 font-medium text-base">دسته‌بندی‌ها</p>
      <div className="bg-white rounded-lg p-4">
        <NestedCheckbox
          categories={categories as any}
          onCategoryChange={handleCategoryChange}
          className="text-neutral-800"
        />
      </div>
    </div>
  );
};

export default CategorySelector;
