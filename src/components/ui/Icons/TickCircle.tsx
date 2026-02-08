import { IconProps } from "@/types";

const TickCircle: React.FC<IconProps> = ({ size, color }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_3214_3352)">
        <path
          d="M9 16.5001C13.1421 16.5001 16.5 13.1423 16.5 9.00012C16.5 4.85799 13.1421 1.50012 9 1.50012C4.85786 1.50012 1.5 4.85799 1.5 9.00012C1.5 13.1423 4.85786 16.5001 9 16.5001Z"
          stroke={color}
          strokeWidth="1.125"
        />
        <path
          d="M6.375 9.37512L7.875 10.8751L11.625 7.12512"
          stroke={color}
          strokeWidth="1.125"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_3214_3352">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default TickCircle;
