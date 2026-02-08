import { IComment } from "@/types/product";
import React, { FC } from "react";
import Rating from "../rating/index.";
import Image from "next/image";
import User from "../ui/Icons/User";

interface ICommentProps {
  data: IComment[];
}

const UserCommentCard: FC<ICommentProps> = ({ data }) => {
  return (
    <div className="flex flex-col">
      {data.map((item, idx) => (
        <div key={idx} className="w-full flex flex-col py-6 border-b">
          <div className="w-full flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <Image
                alt=""
                width={800}
                height={800}
                className="w-6 h-6 rounded-full"
                src={
                  item.avatar ? (
                    item.avatar
                  ) : (
                    <User size={10} color="currentColor" />
                  )
                }
              />

              <p className="text-sm font-normal md:text-base lg:font-medium ">
                {item.firstName} {item.lastName}
              </p>
            </div>
            <Rating rating={item.rate} />
          </div>

          <p className="mt-3 font-normal text-sm text-neutral-300">
            {item.date}
          </p>
          <p className="mt-3 font-normal text-xs md:text-base leading-5 lg:leading-8 text-neutral-600">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
};
export default UserCommentCard;
