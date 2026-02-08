import Rating from "@/components/rating/index.";
import RatingStats from "@/components/RatingStats";
import Button from "@/components/ui/Button";
import Comment from "@/components/ui/Icons/Comment";
import { colors } from "@/store/settings";
import { toPersianNumber } from "@/utils/addCommas";
import React, { FC } from "react";

interface IProductInfoProps {
  ratingStats: {
    ratings: {
      [key: number]: number;
    };
    totalRatings: number;
    averageRating: number;
  };
}

const ReviewSummary: FC<IProductInfoProps> = ({ ratingStats }) => {
  return (
    <div className="w-full flex flex-col py-6 px-3 rounded-2xl shadow-custom_shadow">
      <div className="w-full flex  gap-8">
        <RatingStats
          ratings={ratingStats.ratings}
          totalRatings={ratingStats.totalRatings}
        />

        <div className="w-1/2 flex flex-col justify-between items-end gap-1 ">
          <p className="font-normal lg:font-bold lg:text-2xl" style={{ color: colors.primary }}>
            {toPersianNumber(ratingStats.averageRating.toString())}
          </p>

          <p className="text-xs text-neutral-950">
            {toPersianNumber(ratingStats.totalRatings.toString())} نفر
          </p>
          <Rating rating={ratingStats.averageRating} />
        </div>
      </div>
      <hr className="h-[1px] bg-neutral-200 mt-4" />

      <div className="w-full flex justify-center items-center gap-2 mt-4">
        <Comment color="currentColor" size={20} />
        <p className="text-sm font-normal">
          نظرات خود را در باره این محصول بنویسید
        </p>
      </div>
      <Button style={{backgroundColor:colors.primary}} className="py-3 rounded-lg font-medium mt-6">افزودن نظر</Button>
    </div>
  );
};

export default ReviewSummary;
