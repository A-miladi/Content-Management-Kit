import Image from "next/image";
import bannerImage from "../assets/image/bannerSectionTwo.png";

function BANNER_TWO() {
  return (
    <div className=" w-full mt-[104px] md:mt-[170px] lg:mt-[244px] px-5 xl:px-0 ">
      <div className="w-full  max-w-[1225px] m-auto ">
        <Image
          src={bannerImage}
          alt=""
          width={800}
          height={800}
          className="w-full rounded-[30px]"
        />
      </div>
    </div>
  );
}

export default BANNER_TWO;
