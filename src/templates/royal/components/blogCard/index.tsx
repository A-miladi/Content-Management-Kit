import Button from "@/components/ui/Button";
import ArrowLeft from "@/components/ui/Icons/ArrowLeft";
import Date from "@/components/ui/Icons/Date";
import Image from "next/image";
import blogOne from "../../assets/image/blog-1.jpeg";
import blogTwo from "../../assets/image/blog-2.png";
import { colors } from "@/store/settings";

function BlogCard() {
  const blogData = [
    {
      title: "رازهای  1 طلایی مراقبت از پوست برای زیبایی ماندگار",
      description:
        "با ما همراه باشید تا  1 با نکات طلایی، محصولات موثر و روتین های ساده، پوستی",
      date: " 5 اسفند 1403",
      image: { blogOne },
      style: "styleOne",
    },
    {
      title:
        "رازهای طلایی 2  مراقبت  تست من مراقبت از پوست برای زیبایی ماندگار",
      description:
        "با ما همراه  تست من مراقبت  2 باشید تا با نکات طلایی، محصولات موثر و روتین های ساده، پوستی",
      date: " 5 اسفند 1403",
      image: { blogOne },
      style: "styleTwo",
    },
    {
      title: "رازها 3 ی طلایی مراقبت از پوست برای زیبایی ماندگار",
      description:
        "با ما همراه باشید 3  تا با نکات طلایی، محصولات موثر و روتین های ساده، پوستی",
      date: " 5 اسفند 1403",
      image: { blogTwo },
      style: "styleOne",
    },
    {
      title: "رازهای 4  طلایی  تست من مراقبت از پوست برای زیبایی ماندگار",
      description:
        "با ما همراه  4 باشید تا با نکات طلایی، محصولات موثر و روتین های ساده، پوستی",
      date: " 5 اسفند 1403",
      image: { blogTwo },
      style: "styleTwo",
    },
  ];

  return (
    <div className=" w-full max-w-[1225px] flex flex-col md:flex-row justify-center ">
      <div className="w-full flex flex-wrap items-center justify-between gap-4 xl:gap-10 ">
        {blogData.slice(0, 4).map((item, idx) => (
          <div key={idx} className="w-full md:w-[49%] xl:w-[592px] h-[185px] lg:h-[253px] bg-white rounded-xl lg:rounded-[25px] flex justify-between items-start p-[10px] lg:p-4 gap-3 lg:gap-4">
            <div className="h-full w-full flex flex-col justify-between items-start">
              <div>
                <h4 style={{color:colors.textColor}} className="text-xs lg:text-base font-semibold lg:font-bold leading-[18px] text-justify lg:leading-[28px] ">
                  {item.title}
                </h4>
                <p className="lg:mt-1 lg:mb-0 mt-3 mb-2 font-medium text-xs lg:text-sm lg:leading-[25px] overflow-hidden text-ellipsis line-clamp-2 lg:line-clamp-3 text-right">
                  {item.description}
                </p>
                <div className="w-full flex justify-start items-center gap-1 xl:mt-2">
                  <Date size={14} color="#000" />
                  <p className=" text-xs font-normal mt-1"> {item.date}</p>
                </div>
              </div>

              <div className="w-full flex justify-end">
                <Button style={{backgroundColor:colors.secondary}} className="relative rounded-full flex justify-center items-center text-[10px] lg:text-base font-semibold w-[104px] lg:w-[204px] h-[27px] lg:h-[50px] p-[2px] ">
                  مشاهده
                  <div className="bg-white absolute left-0.5 flex justify-center items-center rounded-full w-[23px] h-[23px] lg:w-[46px] lg:h-[46px]">
                    {<ArrowLeft color="#A10707" className=" lg:w-6" />}
                  </div>
                </Button>
              </div>
            </div>
            <Image
              alt=""
              width={800}
              height={800}
              src={blogTwo}
              className="w-[120px] h-full lg:w-[204px] rounded-xl lg:rounded-[20px] "
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogCard;
