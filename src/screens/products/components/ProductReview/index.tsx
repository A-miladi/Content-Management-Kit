"use client";
import Button from "@/components/ui/Button";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import { colors } from "@/store/settings";
import { FC, useState } from "react";

interface IReviewProps {
  data: string[];
}
const MAX_LENGTH = 648;

const ProductReview: FC<IReviewProps> = ({ data }) => {
  const [isShowMore, setIsShowMore] = useState(false);
  
  return (
    <>
      {data.map((item, idx) => {
        const shouldTruncate = item.length > MAX_LENGTH;
        const displayedText =
          isShowMore || !shouldTruncate
            ? item
            : item.slice(0, MAX_LENGTH) + "...";

        return (
          <div key={idx} className="w-full flex flex-col items-start">
            <p className="font-normal text-xs md:text-base lg:font-normal mt-3 lg:mt-5 leading-5 lg:leading-8 text-justify">
              {displayedText}
            </p>

            {shouldTruncate && !isShowMore && (
              <Button
                onClick={() => setIsShowMore(true)}
                style={{ color: colors.secondary }}
                className="bg-transparent mt-2"
              >
                مشاهده بیشتر
                <ArrowDown
                  className="rotate-90"
                  size={20}
                  color="currentColor"
                />
              </Button>
            )}
          </div>
        );
      })}
    </>
  );
};

export default ProductReview;
