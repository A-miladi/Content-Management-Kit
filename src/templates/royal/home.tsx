import BANNER from "./sections/Banner";
import BEST_SELLING_PRODUCT from "./sections/BestSellingProduct";
import DISCOUNT_PRODUCT from "./sections/DiscountProduct";

import BLOG from "./sections/Blog";
import CATEGORY_LIST_ONE from "./sections/CategoryListOne";
import FOOTER from "./sections/Footer";

import BANNER_TWO from "./sections/BannerTwo";
import HERO from "./sections/Hero";
import Navbar from "./sections/Navbar";
import NewProduct from "./sections/NewProduct";
import Testimonials from "./sections/Testimonials";
import WHY_US from "./sections/WhyUs";

export default function Home() {
  return (
    <div className="text-center relative">
      <Navbar />
      <HERO />
      <BANNER_TWO />
      <DISCOUNT_PRODUCT />
      <BEST_SELLING_PRODUCT />
      <BANNER />
      <NewProduct />
      <CATEGORY_LIST_ONE />
      <BLOG />
      <Testimonials />
      <WHY_US />
      <FOOTER />
    </div>
  );
}
