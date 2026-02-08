import Button from "@/components/ui/Button";
import MultiSelect, { Option } from "@/components/ui/MultiSelect/MultiSelect";
import TextArea from "@/components/ui/TextArea";
import TextInput from "@/components/ui/TextInput";
import { API_URL } from "@/constants/api";
import { useAddProductContext } from "@/context/AddProductContext";
import useFetch from "@/hooks/useFetch";
import usePost from "@/hooks/usePost";
import usePut from "@/hooks/usePut";
import { IGetCategories, IProductCategories } from "@/services/categories";
import { IProductDataResponse } from "@/services/product";
import { useAddProduct } from "@/store/useAddProduct";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { useRouter, useSearchParams } from "next/navigation";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type ProductFormValues = {
  name: string;
  sku: string;
  description?: string;
  categoryId: string[];
  websiteId: string;
  onSale: number;
};

const ProductInfo: FC = () => {
  const { setCurrentContent } = useAddProductContext();
  const { setProduct, product } = useAddProduct();
  const { webInfo } = useWebInfoStore();
  const params = useSearchParams();
  const router = useRouter();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isValid },
    watch,
  } = useForm<ProductFormValues>({
    mode: "onChange",
    defaultValues: {
      name: "",
      sku: "",
      description: "",
      categoryId: [],
    },
  });
  const descriptionValue = watch("description");
  const { data, loading, refetch } = useFetch<IGetCategories>(
    `${API_URL.Categories.getCategories}/${webInfo.id}`,
    { autoFetch: false }
  );

  const { execute, loading: addProductLoading } = usePost<
    IProductDataResponse,
    ProductFormValues
  >(`${API_URL.product.CreateProduct}`, {
    onSuccess: (res) => {
      const response = res.data;
      setProduct({
        ...product,
        id: response.id,
        name: response.name,
        sku: response.sku,
        description: response.description || "",
        Categories: response.Categories.map((cat) => ({
          productId: cat.productId,
          categoryId: cat.categoryId,
          assignedAt: cat.assignedAt,
          category: cat.category,
        })),
        websiteId: response.websiteId,
        onSale: response.onSale,
      });
      toast.success("محصول با موفقت ایجاد شد");
      const newParams = new URLSearchParams(params.toString());
      newParams.set("productId", response.id || "");
      router.replace(`?${newParams.toString()}`);
    },
    onError(error) {
      toast.error(error);
    },
  });

  function handleReset() {
    const newParams = new URLSearchParams(params.toString());
    newParams.delete("productId");
    router.replace(`?${newParams.toString()}`);
    setProduct({
      id: "",
      name: "",
      sku: "",
      description: "",
      Categories: [],
      websiteId: "",
      onSale: 0,
    });
    reset({
      name: "",
      sku: "",
      description: "",
      categoryId: [],
    });
    setSelectedCategories([]);
  }
  const productId = params.get("productId");
  const categoryOptions = useMemo(() => {
    if (!data?.data || !Array.isArray(data.data)) return [];

    const parseCategories = (categories: IProductCategories[]): Option[] => {
      return categories.reduce<Option[]>((acc, item) => {
        if (item && item.id && item.name) {
          acc.push({ label: item.name, value: item.id });

          if (Array.isArray(item.children) && item.children.length > 0) {
            acc.push(...parseCategories(item.children));
          }
        }
        return acc;
      }, []);
    };

    return parseCategories(data.data);
  }, [data?.data]);

  const { data: singleProduct, refetch: fetchProduct } =
    useFetch<IProductDataResponse>(`${API_URL.product.product}/${productId}`, {
      autoFetch: false,
      onSuccess: (res) => {
        const singleData = res.data;
        if (singleData) {
          reset({
            name: singleData.name,
            sku: singleData.sku,
            description: singleData.description || "",
            Categories: singleData?.Categories.map((cat) => ({
              productId: cat.productId,
              categoryId: cat.categoryId,
              assignedAt: cat.assignedAt,
              category: cat.category,
            })),
          });
          setProduct({
            id: singleData.id,
            name: singleData.name,
            sku: singleData.sku,
            description: singleData.description || "",
            Categories: singleData.Categories,
            websiteId: singleData.websiteId,
            onSale: singleData.onSale,
          });
        }
      },
    });
  const { execute: editProduct, loading: editProductLoading } = usePut<
    IProductDataResponse,
    ProductFormValues
  >(`${API_URL.product.product}/${productId}`, {
    onSuccess: (res) => {
      const response = singleProduct?.data;
      setProduct({
        ...product,
        id: response?.id,
        name: response?.name,
        sku: response?.sku,
        description: response?.description || "",
        Categories: response?.Categories.map((cat) => ({
          productId: cat.productId,
          categoryId: cat.categoryId,
          assignedAt: cat.assignedAt,
          category: cat.category,
        })),
        websiteId: response?.websiteId,
        onSale: response?.onSale,
      });
      toast.success(res.message);
    },
    onError(error) {
      toast.error(error);
    },
  });
  const handleCategoryChange = (selectedOptions: Option[]) => {
    setValue(
      "categoryId",
      selectedOptions.map((option) => option.value),
      { shouldValidate: true }
    );
    setSelectedCategories(selectedOptions.map((option) => option.value));
  };
  const handleEditorChange = (value: string) => {
    setValue("description", value);
  };

  const onSubmit = (data: ProductFormValues) => {
    const productFormData: ProductFormValues = {
      name: data.name,
      sku: data.sku,
      description: data.description || "",
      categoryId: data.categoryId,
      websiteId: webInfo.id,
      onSale: 1,
    };

    if (!productId) {
      execute(productFormData);
    } else {
      editProduct(productFormData);
    }
  };
  useEffect(() => {
    if (webInfo?.id) {
      refetch();
    }
  }, [webInfo?.id, refetch]);
  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, []);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full flex flex-col gap-4 px-2"
    >
      <div className="text-lg font-medium w-full flex justify-between items-center border-b border-dashed border-neutral-100 pb-4 mb-2">
        <p> اطلاعات محصول را وارد کنید</p>
        <div className="flex gap-2">
          <Button
            loading={addProductLoading || editProductLoading}
            disabled={!isValid}
            type="submit"
            className="px-4 py-2 rounded-lg font-medium"
          >
            {productId ? "ذخیره تغییرات" : "ایجاد محصول جدید"}
          </Button>
          {productId && (
            <Button
              type="button" // Changed to button to prevent form submission
              onClick={handleReset}
              className="px-6 py-2 rounded-lg font-medium"
            >
              بروز رسانی
            </Button>
          )}
        </div>
      </div>
      <TextInput
        label="نام محصول"
        labelClassName="font-normal text-neutral-800 text-sm"
        parent="w-full"
        className="w-full h-10 border text-neutral-950"
        placeholder="نام محصول را وارد کنید"
        required
        defaultValue={product.name || ""}
        errorMessage={errors.name?.message ?? undefined}
        {...register("name", { required: "نام محصول اجباری است" })}
      />

      <div className="w-full flex items-center  gap-2">
        <TextInput
          label="شناسه محصول"
          labelClassName="font-normal text-neutral-800 w-1/2"
          parent="w-full"
          className="w-full h-10 border text-neutral-950"
          placeholder="SKU-23779"
          defaultValue={product.sku || ""}
          errorMessage={errors.sku?.message ?? undefined}
          {...register("sku", {
            pattern: {
              value: /^[a-zA-Z0-9-]*$/,
              message: "فقط شامل حروف انگلیسی، اعداد و '-' باشد",
            },
          })}
        />

        <MultiSelect
          label="دسته‌بندی محصول"
          labelClassName="font-normal text-neutral-800 text-sm w-1/2"
          loading={loading}
          isCustomAdd={false}
          selectedValues={selectedCategories}
          placeholder="دسته بندی محصولات"
          options={categoryOptions}
          required
          emptyActionLabel="افزودن دسته بندی جدید"
          onEmptyAction={() => setCurrentContent("CATEGORIES")}
          errorMessage={
            (watch("categoryId") || []).length === 0 && isValid
              ? "انتخاب دسته بندی اجباری است"
              : undefined
          }
          onChange={handleCategoryChange}
          defaultValue={
            productId ? product.Categories?.map((cat) => cat.categoryId) : []
          }
        />
      </div>

      <div ref={editorContainerRef}>
        <TextArea
          label="توضیحات محصول"
          placeholder="شروع به نوشتن توضیحات کنید"
          value={descriptionValue}
          onChange={(e) => handleEditorChange(e.target.value)}
          className="w-full text-neutral-900 h-[250px]"
          rows={10}
        />
      </div>
    </form>
  );
};

export default ProductInfo;
