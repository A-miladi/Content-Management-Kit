import Image from "next/image";

const features = [
  {
    title: "ضمانت بازگشت کالا",
    image: "/assets/image/ReturnGuarantee.png",
  },
  {
    title: "ضمانت اصل بودن کالا",
    image: "/assets/image/authenticity.png",
  },
  {
    title: "ارسال سریع",
    image: "/assets/image/delivery.png",
  },
  {
    title: "پشتیبانی ۲۴ ساعته",
    image: "/assets/image/support.png",
  },
];

function ServiceFeatures() {
  return (
    <div className="w-full bg-neutral-50 mt-[88px] py-6">
      <div className="w-full max-w-[1225px] m-auto px-5 xl:px-0 flex items-center justify-between gap-10 lg:gap-0">
        {features.map((item, idx) => (
          <div key={idx} className=" flex flex-col items-center gap-2">
            <Image
              src={item.image}
              alt=""
              width={800}
              height={800}
              className="w-10 lg:w-[72px]"
            />
            <p className="text-sm lg:text-base text-center">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServiceFeatures;
