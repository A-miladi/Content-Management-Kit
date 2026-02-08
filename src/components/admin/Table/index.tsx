import Button from "@/components/ui/Button";
import Edit from "@/components/ui/Icons/Edit";
import FilterSingle from "@/components/ui/Icons/FilterSingle";
import Link from "@/components/ui/Icons/Link";
import OpenEye from "@/components/ui/Icons/OpenEye";
import Trash from "@/components/ui/Icons/trash";
import useOutsideClick from "@/hooks/useOutsideClick";
import toPersianDigits from "@/utils/toPersianDigits";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { FC, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Filter from "./Filter";

type TableColumn = {
  key: string;
  header: string;
};

type TableRow = {
  [key: string]: string | number | boolean | object | [] | undefined | null;
};

type TableProps = {
  columns: TableColumn[];
  data: TableRow[];
  selectable?: boolean;
  onSelect?: (selectedIds: string[]) => void;
  TitleWidth?: string;
  titleClassName?: string;
  image?: Record<string, string>;
  onVisit?: () => void;
  filter?: boolean;
  onDelete?: (id: string[]) => void;
  onCopyLink?: (id: string) => void;
  loading?: boolean;
  handleDeleteFilter?: (catId: string | string[] | undefined) => Promise<void>;
  handleEditFilter?: (catId: string) => Promise<void>;
  emptyMessage?: string;
  onEdit?: boolean;
};

const Table: FC<TableProps> = ({
  onDelete,
  columns,
  data,
  selectable = false,
  onSelect,
  titleClassName,
  TitleWidth,
  image,
  filter = false,
  onVisit,
  onCopyLink,
  loading = false,
  handleDeleteFilter,
  handleEditFilter,
  emptyMessage = "هیچ محصولی برای نمایش وجود ندارد",
  onEdit,
}) => {
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [openFilterRowId, setOpenFilterRowId] = useState<number | null>(null);
  const Ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  useOutsideClick(Ref as React.RefObject<HTMLElement>, () => {
    setOpenFilterRowId(null);
  });

  const handleRowSelect = (id: string) => {
    let newSelectedRows: string[];
    if (selectedRows.includes(id)) {
      newSelectedRows = selectedRows.filter((rowId) => rowId !== id);
    } else {
      newSelectedRows = [...selectedRows, id];
    }
    setSelectedRows(newSelectedRows);
    if (onSelect) onSelect(newSelectedRows);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allIds = data.map((row) => row.id as string);
      setSelectedRows(allIds);
      if (onSelect) onSelect(allIds);
    } else {
      setSelectedRows([]);
      if (onSelect) onSelect([]);
    }
  };

  const handleDeleteSelected = () => {
    if (onDelete) onDelete(selectedRows);
  };

  const filterOption = (rowId: string) => [
    {
      label: "ویرایش",
      icon: <Edit size={20} color="#3D3D3D" />,
      action: handleEditFilter
        ? () => handleEditFilter(rowId)
        : () => Promise.resolve(),
    },
    {
      label: "حذف",
      icon: <Trash size={20} color="#3D3D3D" />,
      action: handleDeleteFilter
        ? () => handleDeleteFilter(rowId)
        : () => Promise.resolve(),
    },
  ];

  const getColumnWidthClass = (index: number) => {
    if (index === 0 && titleClassName) return titleClassName;
    return "w-[13%]";
  };

  const getActionColumnClass = () => {
    return `flex items-center ${onVisit || filter || onDelete || onCopyLink ? "w-[10%]" : ""}`;
  };

  const getCheckboxColumnClass = () => {
    return selectedRows.length > 1 ? "" : "w-[0%]";
  };

  return (
    <div className="h-full md:w-full">
      <table className="w-full">
        <thead className="border border-neutral-50 rounded-lg flex w-full px-4">
          <tr className={`flex justify-between w-full items-center py-2 `}>
            {selectable && (
              <th
                className={`flex items-center justify-center gap-2 ${getCheckboxColumnClass()}`}
              >
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={
                    selectedRows.length === data?.length && data.length > 0
                  }
                />
                {selectedRows.length > 1 && (
                  <span className="text-xs ml-1 font-normal text-primary-700">
                    {`${toPersianDigits(selectedRows.length.toString())} محصول انتخاب شده`}
                  </span>
                )}
              </th>
            )}

            {selectedRows.length >= 1 ? (
              <th
                onClick={handleDeleteSelected}
                className="px-2 py-1 bg-red-100 hover:bg-red-200 rounded-md flex items-center justify-center cursor-pointer gap-1"
              >
                <Trash color="red" size={16} />
                <p className="text-xs font-normal text-red-600">حذف</p>
              </th>
            ) : (
              <>
                {columns.map((column, idx) => (
                  <th
                    key={column.key}
                    className={`flex text-neutral-700 text-xs items-center justify-center ${getColumnWidthClass(idx)}`}
                  >
                    {column.header}
                  </th>
                ))}
                <th
                  className={`${getActionColumnClass()} justify-center gap-2`}
                />
              </>
            )}
          </tr>
        </thead>
        <tbody className="w-full flex flex-col border border-neutral-50 rounded-lg px-4">
          {loading ? (
            <>
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <tr
                    key={index}
                    className={`flex justify-between w-full py-4 items-center ${
                      index !== 4 && "border-b border-neutral-50"
                    }`}
                  >
                    {selectable && (
                      <td
                        className={`flex items-center justify-center ${getCheckboxColumnClass()}`}
                      >
                        <Skeleton circle width={18} height={18} />
                      </td>
                    )}

                    {columns.map((column, idx) => (
                      <td
                        key={column.key}
                        className={`flex items-center justify-center ${getColumnWidthClass(idx)}`}
                      >
                        {idx === 0 && image ? (
                          <div className="flex flex-col items-center">
                            <Skeleton
                              width={112}
                              height={112}
                              className="rounded-lg"
                            />
                          </div>
                        ) : (
                          <Skeleton width={idx === 0 ? 120 : 90} height={20} />
                        )}
                      </td>
                    ))}

                    <td
                      className={`${getActionColumnClass()} justify-center gap-2`}
                    >
                      {onVisit && <Skeleton circle width={32} height={32} />}
                      {onDelete && <Skeleton circle width={32} height={32} />}
                      {onCopyLink && <Skeleton circle width={32} height={32} />}
                      {filter && <Skeleton circle width={32} height={32} />}
                    </td>
                  </tr>
                ))}
            </>
          ) : data.length !== 0 ? (
            data.map((row, id) => (
              <tr
                key={id}
                className={`flex justify-between w-full py-3 items-center ${
                  id !== data.length - 1 && "border-b border-neutral-50"
                }`}
              >
                {selectable && (
                  <td
                    className={`flex items-center justify-center ${getCheckboxColumnClass()}`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(row.id as string)}
                      onChange={() => handleRowSelect(row.id as string)}
                    />
                  </td>
                )}

                {columns.map((column, index) => (
                  <td
                    key={column.key}
                    className={`flex items-center justify-center ${getColumnWidthClass(index)}`}
                  >
                    {index === 0 && image && (
                      <Image
                        width={800}
                        height={800}
                        src={image[row.id as string]}
                        alt={`Product image`}
                        className="h-28 rounded-lg p-2"
                      />
                    )}
                    <p
                      className={`text-sm font-normal text-neutral-900 truncate text-center ${
                        index === 0 && TitleWidth
                      }`}
                    >
                      {toPersianDigits(row[column.key] as string)}
                    </p>
                  </td>
                ))}

                <td
                  className={`${getActionColumnClass()} justify-end  gap-2 relative`}
                >
                  <div className="flex gap-2">
                    {onVisit && (
                      <Button
                        onClick={onVisit}
                        className="w-6 p-1 bg-primary-100 hover:bg-primary-200"
                      >
                        <OpenEye color="#07744E" size={16} />
                      </Button>
                    )}
                    {onEdit && (
                      <Button
                        onClick={() =>
                          router.push(
                            `/dashboard/product/add-product?productId=${row.id as string}`
                          )
                        }
                        className="w-6 p-1 bg-primary-100 hover:bg-primary-200"
                      >
                        <Edit color="#07744E" size={16} />
                      </Button>
                    )}
                    {onDelete && (
                      <Button
                        onClick={() => onDelete([row.id as string])}
                        className="w-6 p-1 bg-primary-100 hover:bg-primary-200"
                      >
                        <Trash color="#07744E" size={16} />
                      </Button>
                    )}
                    {onCopyLink && (
                      <Button
                        onClick={() => onCopyLink(row.id as string)}
                        className="w-6 p-1 bg-primary-100 hover:bg-primary-200"
                      >
                        <Link color="#07744E" size={16} />
                      </Button>
                    )}
                    {filter && (
                      <Button
                        onClick={() =>
                          setOpenFilterRowId(
                            openFilterRowId === row.id
                              ? null
                              : (row.id as number)
                          )
                        }
                        className="w-6 p-1 bg-primary-100 hover:bg-primary-200 "
                      >
                        <FilterSingle color="#07744E" size={16} />
                      </Button>
                    )}
                  </div>

                  {openFilterRowId === row.id && row.id && (
                    <div ref={Ref} className="absolute z-40 w-52 left-0 top-10">
                      <Filter
                        onClose={() => setOpenFilterRowId(null)}
                        filters={filterOption(row.id.toString())}
                      />
                    </div>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr className="w-full flex md:items-center max-md:pr-14 md:justify-center py-10">
              <td colSpan={columns.length + (selectable ? 1 : 0)}>
                <p className="text-center text-xs font-bold py-4 text-neutral-500 md:static">
                  {emptyMessage}
                </p>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
