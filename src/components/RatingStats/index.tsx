import { toPersianNumber } from "@/utils/addCommas";
import { FC } from "react";

interface RatingStatsProps {
  ratings: {
    [key: number]: number;
  };
  totalRatings:number
}

const RatingStats: FC<RatingStatsProps> = ({ ratings,totalRatings }) => {
  return (
    <div className="w-full flex flex-col">
      {[5, 4, 3, 2, 1].map((rating) => (
        <div key={rating} className="flex items-center gap-2">
          <div className="flex-1 h-2 bg-neutral-50 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FFDD00] rounded-full"
              style={{
                width: `${((ratings[rating] || 0) / totalRatings) * 100}%`,
              }}
            />
          </div>
          <div className="flex items-center gap-1 ">
            <span className="text-sm text-neutral-300">
              {toPersianNumber(rating.toString())}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RatingStats;
