
import Button from "@/components/ui/Button";
import ArrowDown from "@/components/ui/Icons/ArrowDown";
import BlogCard from "../components/blogCard";
import { colors } from "@/store/settings";

export default function BLOG() {

	return (
		<div style={{backgroundColor:colors.backgroundOpacity}} className="w-full  flex flex-col items-center  px-5 xl:px-0 py-6 lg:py-10 ">
			<div className="w-full max-w-[1225px] flex justify-between items-center mb-6">
				<h2 style={{color:colors.textColor}} className="font-bold text-sm lg:text-[24px]">جدیدترین مقالات دنیای زیبایی </h2>
				<Button className="bg-transparent text-[#585858] text-sm lg:text-2xl lg:font-medium font-normal">مشاهده همه
					<ArrowDown color="#585858" size={18} className=" rotate-90"/>
				</Button>
			</div>
			<BlogCard/>
		</div>
	);
}
