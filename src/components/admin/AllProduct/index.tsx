"use client";
import Button from "@/components/ui/Button";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { API_URL } from "@/constants/api";
import useDelete from "@/hooks/useDelete";
import useFetch from "@/hooks/useFetch";
import { IDeleteProduct, IProduct } from "@/services/product";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useMemo } from "react";
import toast from "react-hot-toast";
import SearchBar from "../SearchBar";
import Table from "../Table";

const Titles = [
  { key: "name", header: "عنوان" },
  { key: "sku", header: "کد کالا" },
  { key: "regular_price", header: "قیمت" },
  { key: "stock_quantity", header: "موجودی کالا" },
  { key: "category", header: "دسته‌ها" },
];

const ALL_PRODUCTS_FILTER = "";
const NOT_AVAILABLE_FILTER = "stock_status";
const NEWEST_FILTER = "sortField";
const PRICE_FILTER = "sortField";

const filterData = [
  { label: "تمام محصولات", type: ALL_PRODUCTS_FILTER, value: "" },
  { label: "اتمام موجودی", type: NOT_AVAILABLE_FILTER, value: "NOT_AVAILABLE" },
  {
    label: "جدیدترین‌ها",
    type: NEWEST_FILTER,
    value: "createdAt",
    sort: "desc",
  },
  {
    label: "گران ترین",
    type: PRICE_FILTER,
    value: "regular_price",
    sort: "desc",
  },
  {
    label: "ارزان ترین",
    type: PRICE_FILTER,
    value: "regular_price",
    sort: "asc",
  },
];

const AllProduct = () => {
  const router = useRouter();
  const { webInfo } = useWebInfoStore();
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [currentFilter, setCurrentFilter] = useState(0);

  const queryString = useMemo(() => {
    return searchParams.toString()
      ? `?${searchParams.toString()}`
      : ALL_PRODUCTS_FILTER;
  }, [searchParams]);

  const { data, loading, refetch } = useFetch<IProduct>(
    `${API_URL.product.FilterProduct}/${webInfo.id}?limit=10&page=${currentPage}&${searchParams.toString()}`,
    { autoFetch: false }
  );

  //delete
  const { execute } = useDelete<IDeleteProduct, { ids: string[] }>(
    `${API_URL.product.DeleteProduct}`,
    {
      onSuccess: (data) => {
        toast.success(data.message);
        refetch();
      },
      onError: (error) => {
        toast.error(error);
      },
    }
  );

  const products = data?.data?.products || [];
  const mediaUrls = useMemo(() => {
    return products.reduce(
      (acc, product) => {
        const imageUrl = product.MediaItem[0]?.Media?.url;
        if (imageUrl) {
          product.id = imageUrl;
        }
        return acc;
      },
      {} as Record<string, string>
    );
  }, [products]);

  const hasImages = Object.keys(mediaUrls).length > 0;

  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const currentItems = useMemo(() => {
    return products.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
    );
  }, [products, currentPage, itemsPerPage]);

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handlePrevious = useCallback(() => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }, [currentPage]);

  const handleNext = useCallback(() => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  }, [currentPage, totalPages]);

  //delete
  const handleDelete = () => {
    execute();
  };

  const createQueryString = useCallback(
    (type: string, value: string, sort: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.delete(NOT_AVAILABLE_FILTER);
      params.delete(NEWEST_FILTER);
      params.delete(PRICE_FILTER);
      params.delete("categoryId");
      if (type && value) {
        if (type === NOT_AVAILABLE_FILTER) {
          params.set(type, value);
        } else if (type === NEWEST_FILTER) {
          params.set(type, value);
          params.set("sortOrder", sort);
        } else if (type === PRICE_FILTER) {
          params.set(type, value);
          params.set("sortOrder", sort);
        }
      }
      return params.toString();
    },
    [searchParams]
  );

  const handleNameFilterChange = useCallback(
    (name: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (name) {
        params.set("name", name);
      } else {
        params.delete("name");
      }
      router.push(pathname + "?" + params.toString());
    },
    [searchParams, router, pathname]
  );

  const handleCategoryFilterChange = useCallback(
    (categoryId: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (categoryId) {
        params.delete(NOT_AVAILABLE_FILTER);
        params.delete(NEWEST_FILTER);
        params.delete(PRICE_FILTER);
        params.set("categoryId", categoryId);
      } else {
        params.delete("categoryId");
      }
      router.push(pathname + "?" + params.toString());
    },
    [searchParams, router, pathname]
  );

  const getCurrentFilterIndex = useCallback(() => {
    const params = new URLSearchParams(searchParams.toString());
    return filterData.findIndex((filter) => {
      const paramValue = params.get(filter.type);
      const sortOrder = params.get("sortOrder");
      if (filter.type === NOT_AVAILABLE_FILTER) {
        return paramValue === filter.value;
      }
      if (filter.type === NEWEST_FILTER || filter.type === PRICE_FILTER) {
        return paramValue === filter.value && sortOrder === filter.sort;
      }
      return (
        !params.get(NOT_AVAILABLE_FILTER) &&
        !params.get(NEWEST_FILTER) &&
        !params.get(PRICE_FILTER)
      );
    });
  }, [searchParams]);

  useEffect(() => {
    const currentFilterIndex = getCurrentFilterIndex();
    setCurrentFilter(currentFilterIndex !== -1 ? currentFilterIndex : 0);
  }, [getCurrentFilterIndex]);

  useEffect(() => {
    refetch();
  }, [queryString, currentPage, refetch]);

  return (
    <main className="flex flex-col w-full">
      <section className="flex flex-col gap-4 w-full overflow-x-hidden">
        <SearchBar
          onNameFilterChange={handleNameFilterChange}
          onCategoryFilterChange={handleCategoryFilterChange}
          title="محصولات"
          buttonTitle="ایجاد محصول"
          buttonLink="/dashboard/product/add-product"
        />

        <div className="flex w-full relative items-center bg-white rounded-2xl px-4 shadow-lg justify-between">
          <div className="w-full flex items-center gap-6 max-md:flex-wrap max-md:flex-col max-md:h-14 overflow-x-auto">
            {filterData?.map((filter, index) => {
              return (
                <div key={index}>
                  <li
                    className={`py-3 px-1 text-sm font-normal cursor-pointer ${
                      index === currentFilter
                        ? "text-primary-700 border-b border-primary-700"
                        : "text-neutral-900"
                    }`}
                    onClick={() => {
                      const newQueryString = createQueryString(
                        filter.type,
                        filter.value,
                        filter.sort ?? ""
                      );
                      setCurrentFilter(index);
                      router.push(pathname + "?" + newQueryString);
                    }}
                  >
                    {filter.label}
                  </li>
                </div>
              );
            })}
          </div>
        </div>

        <div className="md:w-full h-full md:flex bg-white rounded-2xl shadow-lg px-5 py-3 overflow-x-auto">
          <Table
            {...(hasImages && { image: mediaUrls })}
            loading={loading}
            filter={false}
            onDelete={handleDelete}
            onVisit={() => {}}
            TitleWidth="w-full"
            titleClassName="w-[28%] gap-5"
            columns={Titles}
            data={currentItems.map((product) => ({
              ...product,
              category: product.Categories.map((cat) => cat.category.name).join(
                ", "
              ),
            }))}
            onEdit
            selectable={true}
            emptyMessage="هیچ محصولی برای نمایش وجود ندارد"
          />
        </div>
      </section>
      <div className="flex justify-center items-center mt-4 gap-2">
        {data?.data?.products.length !== 0 && (
          <>
            {currentPage !== 1 && (
              <Button
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className="bg-white w-8 h-8 -rotate-90"
              >
                <ArrowDown color="black" />
              </Button>
            )}
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handlePageChange(index + 1)}
                className={`mx-0.5 w-8 h-8 pt-1 rounded-lg ${
                  currentPage === index + 1
                    ? "bg-primary-600 text-white"
                    : "bg-transparent text-neutral-900 hover:bg-gray-100"
                }`}
              >
                {index + 1}
              </button>
            ))}
            {currentPage !== totalPages && (
              <Button onClick={handleNext} className="bg-white w-8 h-8">
                <ArrowDown color="black" className="rotate-90" />
              </Button>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default AllProduct;
