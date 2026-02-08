import React from "react";

interface RatingProps {
  rating: number;
}

const Rating: React.FC<RatingProps> = ({ rating }) => {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <span
        key={i}
        className={`text-xs lg:text-base ${i < rating ? "text-[#FFDD00]" : "text-gray-300"}`}
      >
        ★
      </span>
    );
  }

  return <div className="flex gap-2">{stars}</div>;
};

export default Rating;
