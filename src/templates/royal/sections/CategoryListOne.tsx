import Image from "next/image";
import banner from "../assets/image/banner.png";
import bannerOne from "../assets/image/purpleBanner.png";
import bannerTwo from "../assets/image/redBanner.jpg";

function CATEGORY_LIST_ONE() {
  return (
    <section className="mb-10 lg:mb-[104px] w-full flex justify-center items-center relative">
      <div className="w-full h-[300px] bg-[#FFF0F0] absolute -z-50"></div>

      <div className="w-full  flex flex-col lg:flex-row justify-between max-w-[1225px] px-5 xl:px-0 gap-2 lg:gap-4">
        <div className="w-full lg:w-1/2 relative">
          <Image
            alt=""
            width={800}
            height={800}
            src={banner}
            className=" w-full lg:h-[540] rounded-3xl"
          />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col gap-2 lg:gap-4 ">
          <div className="w-full  relative ">
            <Image
              alt=""
              width={800}
              height={800}
              src={bannerOne}
              className="w-full flex lg:h-[262px] rounded-3xl"
            />
          </div>

          <div className="w-full  relative">
            <Image
              alt=""
              width={800}
              height={800}
              src={bannerTwo}
              className="w-full flex lg:h-[262px] rounded-3xl"
            />

          </div>
        </div>
      </div>
    </section>
  );
}

export default CATEGORY_LIST_ONE;
