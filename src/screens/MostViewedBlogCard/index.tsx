import Image from "next/image";
import React, { FC } from "react";
interface IProps{
  image:string
  title:string
  date:string
}
const MostViewedBlogCard:FC<IProps>=({image,title,date}) =>{
  return (
    <div className="min-w-[238px] lg:w-full flex p-2 gap-3 max-md:border lg:rounded-none rounded-2xl lg:border-b lg:py-5">
      <Image
        src={image}
        alt=""
        width={800}
        height={800}
        className="w-[88px] h-[88px] lg:w-[140px] lg:h-[84px] rounded-lg"
      />

      <div className="w-full flex flex-col justify-between flex-1 ">
        <h1 className="text-sm font-normal leading-6 text-neutral-950 overflow-hidden text-ellipsis line-clamp-2">
      {title}
        </h1>

        <p className="font-normal text-xs text-neutral-500">{date}</p>
      </div>
    </div>
  );
}

export default MostViewedBlogCard;
