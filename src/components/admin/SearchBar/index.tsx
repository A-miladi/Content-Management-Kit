"use client";
import { useState, useEffect } from "react";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/DropDown";
import Plus from "@/components/ui/Icons/Plus";
import Search from "@/components/ui/Icons/Search";
import TextInput from "@/components/ui/TextInput";
import { API_URL } from "@/constants/api";
import useFetch from "@/hooks/useFetch";
import { IGetCategories } from "@/services/categories";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { CategoryParsDate } from "@/utils/categoryParsedData";
import useDebounce from "@/hooks/useDebounce";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  onNameFilterChange: (name: string | null) => void;
  onCategoryFilterChange: (category: string | null) => void;
  date?: boolean;
  buttonTitle?: string;
  buttonLink?: string;
  title?: string;
}

function SearchBar({
  onNameFilterChange,
  onCategoryFilterChange,
  date,
  buttonTitle,
  buttonLink,
  title,
}: SearchBarProps) {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { webInfo } = useWebInfoStore();
  const debouncedSearchValue = useDebounce(searchValue, 5000);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
  };

  const { data } = useFetch<IGetCategories>(
    `${API_URL.Categories.getCategories}/${webInfo.id}`,
    { autoFetch: false }
  );

  const handleCategoryChange = (value: string) => {
    const newCategory = selectedCategory === value ? null : value;
    setSelectedCategory(newCategory);
    onCategoryFilterChange(newCategory);
  };

  useEffect(() => {
    onNameFilterChange(debouncedSearchValue || null);
  }, [debouncedSearchValue, onNameFilterChange]);

  return (
    <div className="w-full md:h-16 bg-white py-2 relative rounded-xl md:rounded-2xl shadow-lg flex items-center justify-between px-2 md:px-4">
      <div className="flex items-center justify-start gap-3 md:gap-6 w-full md:h-full max-md:flex-wrap">
        <div className="flex h-full items-center md:justify-center gap-4 justify-between max-md:w-full">
          <p className="md:text-2xl text-sm md:font-bold min-w-32 text-center">
            {title}
          </p>
          <div className="w-[1px] h-full bg-neutral-200 max-md:hidden" />
          <Button
            onClick={() => {
              router.push(buttonLink || "/");
            }}
            className="py-2 px-2 gap-2 font-normal md:font-medium md:hidden"
          >
            <p>{buttonTitle}</p>
            <Plus color="#e7e7e7" size={12} />
          </Button>
        </div>

        <div className="flex w-full max-md:w-full max-md:justify-between max-md:flex-wrap items-center gap-2">
          <div className="flex items-center justify-center h-full w-full">
            <TextInput
              parent="w-full"
              className="h-9 w-full bg-neutral-100 rounded-l-none text-neutral-900"
              placeholder=" جستجو کنید"
              value={searchValue}
              onChange={handleSearchChange}
            />

            <div className="w-11 h-9 p-0 rounded-r-none flex items-center justify-center bg-primary-700 rounded-lg">
              <Search color="#e7e7e7" size={20} />
            </div>
          </div>
          <div className="w-full gap-3 md:pl-4 max-md:w-full flex items-center justify-start h-full">
            <Dropdown
              parent="w-1/2"
              labelClassName="text-black"
              className="w-full md:w-full h-9 border-neutral-100 text-neutral-900"
              optionClassName="top-4 w-1/2 bg-neutral-800"
              placeholder="دسته بندی "
              options={CategoryParsDate(data?.data)}
              onChange={handleCategoryChange}
              placeholderClassName="text-neutral-800"
              value={selectedCategory}
            />
            {date && (
              <Dropdown
                parent="w-1/2"
                labelClassName="text-black"
                className="w-full md:w-full h-9 border-neutral-100 text-neutral-900"
                optionClassName="top-4 w-1/2 bg-neutral-800"
                placeholder="همه تاریخ ها"
                options={CategoryParsDate(data?.data)}
                onChange={handleCategoryChange}
                placeholderClassName="text-neutral-800"
                value={selectedCategory}
              />
            )}
          </div>
        </div>
      </div>

      <Button
        onClick={() => {
          router.push(buttonLink || "/");
        }}
        className="h-9 w-1/5 px-2 gap-2 font-medium max-md:hidden"
      >
        <p>{buttonTitle}</p>
        <Plus color="#e7e7e7" size={12} />
      </Button>
    </div>
  );
}

export default SearchBar;
