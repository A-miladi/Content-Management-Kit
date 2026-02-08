import { FC } from "react";

interface IFilterItem {
  label: string;
  icon: React.ReactNode;
  action?: (() => Promise<void>) | undefined;
}

interface IFilterProps {
  filters: IFilterItem[];
  onClose: () => void;
}

const Filter: FC<IFilterProps> = ({ filters, onClose }) => {
  return (
    <div className="w-full bg-white px-1  rounded-lg flex border flex-col items-center shadow-md justify-between">
      {filters.map((item, index) => (
        <div key={index} className="w-full ">
          <li
            className="py-2 px-2 my-1 flex rounded-lg items-center gap-2 hover:bg-neutral-50 cursor-pointer"
            onClick={() => {
              if (item.action) {
                item.action();
              }
              onClose();
            }}
          >
            <span>{item.icon}</span>
            <p className="text-sm font-normal text-neutral-900">{item.label}</p>
          </li>
          {index !== filters.length - 1 && (
            <div className=" bg-neutral-100 h-[1px]" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Filter;
