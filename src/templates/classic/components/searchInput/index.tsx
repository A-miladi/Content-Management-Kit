import Search from "@/components/ui/Icons/Search";
import { colors } from "@/store/settings";
import { forwardRef } from "react";
interface ISearchInputProps {
  onClick: () => void;
}
export const SearchInput = forwardRef<HTMLDivElement, ISearchInputProps>(
  ({ onClick }, ref) => {
    return (
      <div className="w-full h-screen fixed bg-black top-0 left-0 z-10 bg-opacity-35 backdrop-blur-sm flex items-center justify-center">
        <div
          ref={ref}
          className="w-full flex items-center justify-center gap-2"
        >
          <input
            type="text"
            className="md:w-1/3 w-2/3 h-12 rounded-lg placeholder:text-sm px-2 pt-3 pb-4 shadow-lg shadow-[rgba(1,1,1,0.4)]"
            placeholder="نام محصول مورد نظر خود را وارد کنید"
          />
          <button
            onClick={onClick}
            style={{ backgroundColor: colors.primary }}
            className="h-12 w-12 rounded-lg flex items-center justify-center shadow-lg shadow-[rgba(1,1,1,0.4)]"
          >
            <Search color="white" size={24} />
          </button>
        </div>
      </div>
    );
  }
);
