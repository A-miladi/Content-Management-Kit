import { colors } from "@/store/settings";
import SliderTestimonials from "../components/sliderTestimonials";


function Testimonials() {
  return (
    <section className=" w-full flex flex-col mb-[52px] lg:mb-[147px] lg:mt-[160px]">
      {/* responsive title */}
      <div className="w-full flex lg:hidden flex-col bg-white pt-10 pb-[38px] px-[30px] gap-2">
        <h3 className="text-xs font-bold lg:text-xl xl:text-[24px]">
          نظر مشتریان ما،
          <span className="text-[#A10707]">بازتابی از اعتماد و کیفیت</span>
        </h3>
        <p className="text-xs font-normal lg:text-base lg:font-medium  leading-[15px] lg:leading-[30px]">
          ما به رضایت شما افتخار می‌کنیم! اینجا می‌توانید تجربه‌های واقعی
          مشتریان ما را بخوانید و ببینید چرا رویال انتخاب اول علاقه‌مندان به
          زیبایی است
        </p>
      </div>

      <div style={{backgroundColor:colors.backgroundOpacity}} className="w-full flex flex-col lg:flex-row justify-between items-center lg:px-[120px] xl:px-[259px] gap-10 relative">
        <div className=" hidden w-3/6  lg:px-0 pb-9 lg:flex flex-col gap-2 lg:gap-6">
          <h3 style={{color:colors.textColor}} className="text-xs font-bold lg:text-xl xl:text-[24px]">
            نظر مشتریان ما،
            <span className="text-[#A10707]">بازتابی از اعتماد و کیفیت</span>
          </h3>
          <p style={{color:colors.textColor}} className="text-xs font-normal lg:text-base lg:font-medium  leading-[15px] lg:leading-[30px]">
            ما به رضایت شما افتخار می‌کنیم! اینجا می‌توانید تجربه‌های واقعی
            مشتریان ما را بخوانید و ببینید چرا رویال انتخاب اول علاقه‌مندان به
            زیبایی است
          </p>
        </div>
        {/* slider */}
        <div className="lg:w-[454px] w-[280px] h-[158px] lg:h-[247px] flex relative">
          <div className="w-full h-full  bg-white border border-neutral-200 rounded-[14px] lg:rounded-[30px] transform -rotate-[10deg] ">
            <div className=" w-full h-full bg-white border border-neutral-200 rounded-[14px] lg:rounded-[30px] transform rotate-[6deg]">
              <div className="w-full h-full bg-white flex flex-col justify-center px-3 py-4 lg:p-6 border border-neutral-200 rounded-[14px] lg:rounded-[30px]  transform rotate-[5deg]">
                <SliderTestimonials />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
