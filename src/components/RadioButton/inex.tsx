import { ChangeEvent, FC } from "react";

interface IRadioButtonProps {
  label: string;
  value: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onClick?: () => void;
}

const RadioButton: FC<IRadioButtonProps> = ({
  label,
  value,
  checked,
  onChange,
  onClick, // ✅ این خط اضافه شده است
}) => {
  return (
    <label className="flex items-center justify-center gap-3 font-normal text-sm text-neutral-600">
      <input
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        onClick={onClick} // ✅ این خط اضافه شده است
        className={`appearance-none w-5 h-5 rounded-full border-2 border-white outline outline-1 outline-neutral-200 ${
          checked ? "bg-primary-600 " : "border-neutral-200"
        } transition-colors duration-200`}
      />
      {label}
    </label>
  );
};

export default RadioButton
