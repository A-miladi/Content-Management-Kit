import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/DropDown";
import Search from "@/components/ui/Icons/Search";
import TextInput from "@/components/ui/TextInput";
import { API_URL } from "@/constants/api";
import useDelete from "@/hooks/useDelete";
import useFetch from "@/hooks/useFetch";
import usePost from "@/hooks/usePost";
import usePut from "@/hooks/usePut";
import {
  ICategoriesP,
  ICategoriesRes,
  IGetCategories,
  IProductCategories,
} from "@/services/categories";
import { useWebInfoStore } from "@/store/useWebInfoStore";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Table from "../../Table";

interface LabelValuePair {
  label: string;
  value: string;
}

type ProductFormValues = {
  name: string;
  slug: string;
  parentId: string | null;
  websiteId: string;
};

const Titles = [
  { key: "name", header: "نام" },
  { key: "slug", header: "نامک" },
];

export interface IUpdateCategory {
  name: string;
  slug: string;
  parentId: string | null;
}

function ProductCategories() {
  const { webInfo } = useWebInfoStore();
  const [showNameMessage, setShowNameMessage] = useState(false);
  const [showSlugMessage, setShowSlugMessage] = useState(false);
  const [showCategoryMessage, setShowCategoryMessage] = useState(false);
  const [updateItem, setUpdateItem] = useState<IProductCategories>();
  const [search, setSearch] = useState("");

  const {
    reset,
    register,
    handleSubmit,
    setValue,
    watch,

    formState: { errors, isValid },
  } = useForm<ProductFormValues>({
    mode: "onChange",
    defaultValues: {
      name: updateItem?.name || "",
      slug: updateItem?.slug || "",
      parentId: updateItem?.parentId || null,
      websiteId: webInfo.id,
    },
  });

  const { data, loading, refetch } = useFetch<IGetCategories>(
    `${API_URL.Categories.getCategories}/${webInfo.id}`
  );

  const { execute } = usePost<ICategoriesRes, ICategoriesP>(
    `${API_URL.Categories.addCategories}`
  );

  const { execute: deleteExecute } = useDelete<
    IGetCategories,
    string | string[]
  >(`${API_URL.Categories.categoriesById}`, {
    onSuccess: (data) => {
      toast.success(data.message);
      reset({
        name: "",
        slug: "",
        parentId: null,
        websiteId: webInfo.id,
      });
      setUpdateItem(undefined);
      refetch();
    },
    onError: (error) => {
      toast.error(error);
    },
  });

  const { execute: updateExecute } = usePut<IGetCategories, IUpdateCategory>(
    `${API_URL.Categories.categoriesById}/${updateItem?.id}`,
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

  function parseData(data?: IProductCategories[]): LabelValuePair[] {
    if (!data) return [];
    return data.reduce<LabelValuePair[]>((acc, item) => {
      acc.push({ label: item.name, value: item.id });
      if (item.children?.length > 0) {
        acc.push(...parseData(item.children));
      }
      return acc;
    }, []);
  }

  const onSubmit = async (data: ProductFormValues) => {
    if (updateItem?.id) {
      const body = {
        name: data.name,
        slug: data.slug,
        parentId: data.parentId,
      };
      updateExecute(body);
    } else {
      const body = {
        name: data.name,
        slug: data.slug,
        websiteId: data.websiteId,
      };
      try {
        await execute(data?.parentId ? data : body);
        reset();
        refetch();
      } catch (error) {
        toast.error(error);
      }
    }
  };

  const handleAllCategoryData = (
    data: IProductCategories[],
    level: number = 0
  ): { id: string; name: string; slug: string }[] => {
    if (!data) return [];

    return data.reduce<{ id: string; name: string; slug: string }[]>(
      (acc, item) => {
        const nameWithPrefix = "- ".repeat(level) + item.name;

        acc.push({ id: item.id, name: nameWithPrefix, slug: item.slug });

        if (item.children && item.children.length > 0) {
          acc.push(...handleAllCategoryData(item.children, level + 1));
        }
        return acc;
      },
      []
    );
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  const filteredCategories = handleAllCategoryData(data?.data || []).filter(
    (category) => category.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleRemoveCategory = async (catId?: string | string[]) => {
    deleteExecute(catId);
  };

  const findCategoryById = (
    categories: IProductCategories[],
    catId: string
  ): IProductCategories | undefined => {
    for (const category of categories) {
      if (category.id === catId) {
        return category;
      }

      if (category.children?.length > 0) {
        const foundInChildren = findCategoryById(category.children, catId);
        if (foundInChildren) {
          return foundInChildren;
        }
      }
    }
    return undefined;
  };

  const handleUpdateCategory = async (catId: string) => {
    const item = data?.data ? findCategoryById(data.data, catId) : undefined;
    reset(item);
    setUpdateItem(item);
  };

  const generateCategoryLink = (catId: string) => {
    return `${webInfo.domain ? webInfo.domain : webInfo.subdomain}/products?categoryId=${catId}`;
  };

  const handleCopyLink = (catId: string) => {
    const categoryLink = generateCategoryLink(catId);
    navigator.clipboard.writeText(categoryLink);
    toast.success("لینک دسته بندی کپی شد!");
  };

  return (
    <div className="w-full flex flex-col gap-4 rounded-2xl px-2 h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full rounded-2xl flex flex-col gap-4"
      >
        <div className="text-lg font-medium w-full flex justify-between items-center border-b border-dashed border-neutral-100 pb-4 mb-2">
          <p>دسته بندی محصولات را وارد کنید</p>
          <Button
            disabled={!isValid}
            type="submit"
            className="px-4 py-2 rounded-lg font-medium"
          >
            {updateItem?.id ? "ویرایش دسته بندی" : "افزودن دسته‌بندی"}
          </Button>
        </div>

        <div className="w-full flex gap-2">
          <div className="w-1/3">
            <TextInput
              label="نام"
              labelClassName="font-normal text-neutral-800"
              parent="w-full"
              className="w-full h-10 border text-neutral-950"
              placeholder="مثال : تلویزیون"
              required
              showTooltip={true}
              tooltipDescription="این نام همان گونه‌ای است که در وبگاه شما نمایان می‌شود"
              setShowContent={setShowNameMessage}
              showContent={showNameMessage}
              errorMessage={
                errors.name?.message ? String(errors.name.message) : undefined
              }
              {...register("name", { required: "نام دسته بندی اجباری است" })}
            />
          </div>
          <div className="w-1/3">
            <TextInput
              label="نامک"
              labelClassName="font-normal text-neutral-800"
              parent="w-full"
              className="w-full h-10 border text-neutral-950"
              placeholder="مثال : tv"
              required
              showTooltip={true}
              tooltipDescription="یک نام اینترنتی نسخه‌ای از یک نام است که برای استفاده در آدرس‌های وب مناسب‌سازی شده است."
              setShowContent={setShowSlugMessage}
              showContent={showSlugMessage}
              errorMessage={
                errors.slug?.message ? String(errors.slug.message) : undefined
              }
              {...register("slug", {
                required: "نامک دسته بندی اجباری است",
                pattern: {
                  value: /^[a-zA-Z0-9-]*$/,
                  message:
                    "شناسه محصول فقط باید شامل حروف انگلیسی، اعداد و '-' باشد",
                },
              })}
            />
          </div>
          <div className="w-1/3">
            <Dropdown
              options={parseData(data?.data)}
              placeholder="هیچکدام"
              className="bg-white  h-10 border-neutral-100 rounded-lg"
              label="دسته مادر"
              labelClassName="text-neutral-800 text-sm"
              optionClassName="bg-white text-black hover:bg-white hover:text-primary-700 mt-1 max-h-[250px]"
              selectedOptionClassname="text-neutral-950"
              defaultValue={watch("parentId") ? watch("parentId") : null}
              loading={loading}
              showTooltip={true}
              tooltipDescription="یک نام اینترنتی نسخه‌ای از یک نام است که برای استفاده در آدرس‌های وب مناسب‌سازی شده است."
              setShowContent={setShowCategoryMessage}
              showContent={showCategoryMessage}
              {...register("parentId")}
              onChange={(selectedOption) =>
                setValue("parentId", selectedOption, {
                  shouldValidate: true,
                })
              }
            />
          </div>
        </div>
      </form>

      <div className="w-full flex flex-col gap-4">
        <div className="w-1/3 flex border rounded-lg">
          <TextInput
            onChange={handleSearch}
            className="w-full h-10 text-neutral-950"
            placeholder="جستجو بین دسته‌بندی‌ها"
          />
          <div className="bg-primary-700 w-10 h-10 flex justify-center items-center rounded-l-lg">
            <Search size={16} color="#fff" />
          </div>
        </div>

        <Table
          loading={loading}
          columns={Titles}
          handleDeleteFilter={(catId) => handleRemoveCategory(catId)}
          handleEditFilter={(catId: string) => handleUpdateCategory(catId)}
          onCopyLink={(catId) => handleCopyLink(catId)}
          filter
          data={filteredCategories}
          selectable
          titleClassName="w-[20%]"
          TitleWidth="w-full flex justify-center"
          emptyMessage="هیچ دسته‌بندی‌ برای نمایش وجود ندارد"
        />
      </div>
    </div>
  );
}

export default ProductCategories;
