import FileUpload from "@/components/ui/FileUploader";
import Gallery from "@/components/ui/Icons/Gallery";
import CategorySelector from "./CategorySelector";
import ProductTag from "./productTag";
import TextInput from "@/components/ui/TextInput";
import TextArea from "@/components/ui/TextArea";
import Button from "@/components/ui/Button";
import Plus from "@/components/ui/Icons/Plus";

export default function AddBlogContext() {
  return (
    <main className="flex w-full h-screen max-md:flex-col">
      <section className="md:w-2/3 w-full md:pt-14 md:pl-8 h-full md:border-l md:border-neutral-100">
        <div className="w-full px-4 md:p-4 md:border border-neutral-200 flex rounded-lg flex-col gap-6">
          <p className="pb-4 border-b text-xl font-medium">ساخت نوشته جدید</p>
          <TextInput
            parent="w-full"
            className="w-full h-12 border"
            placeholder="موضوع مورد نظر خود را وارد کنید"
            label="عنوان نوشته"
          />
          <TextArea
            className="w-full h-64 rounded-lg"
            placeholder="محتوای نوشته را وارد کنید ..."
            label="محتوای نوشته"
          />
        </div>
      </section>
      <section className="flex pb-4 md:w-1/3 flex-col items-center px-4">
        <div className="w-full flex flex-col gap-4 border-b py-4">
          <p>تصاویر محصول خود را بارگذاری کنید</p>
          <FileUpload
            onFileSelect={() => {}}
            label={
              <div className="flex flex-col gap-2 items-center justify-center py-2">
                <Gallery size={48} color="#B0B0B0" />
                <p className="text-sm font-normal text-neutral-800">
                  افزودن تصویر
                </p>
              </div>
            }
            accept="image/*"
            className="w-full min-h-24 max-h-32"
            BoxStyle="border-dashed border-2 bg-white border-neutral-200"
          />
          <p className="text-xs text-neutral-500 px-1">
            از نسبت سایز تصویر 16.9 و حداکثر حجم 6 مگابایت استفاده کنید
          </p>
        </div>
        <div className="w-full py-4 max-h-72 overflow-y-auto overflow-x-hidden mb-4">
          <CategorySelector />
        </div>
        <div className="w-full h-[1px] bg-neutral-100 mb-2" />
        <ProductTag />
      </section>
      <div className="flex md:hidden items-center justify-center w-full px-4 pb-1 pt-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1),0_-2px_4px_-1px_rgba(0,0,0,0.06)]">
        <Button className="w-full h-10 gap-2 md:hidden">
          <Plus color="#e7e7e7" size={12} />
          <p className="text-xs font-medium">ثبت بلاگ</p>
        </Button>
      </div>
    </main>
  );
}
