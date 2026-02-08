"use client";
import ProductDetails from "@/screens/products/components/ProductDetails";
import ProductImagesModal from "@/screens/products/components/ProductImagesModal";
import ProductInfo from "@/screens/products/components/ProductInfo";
import ProductPriceBox from "@/screens/products/components/ProductPriceBox";
import RelatedProduct from "@/screens/products/components/RelatedProduct";
import SingleProductSlider from "@/screens/products/components/SingleProductSlider";
import ServiceFeatures from "@/screens/ServiceFeatures";
import { useState } from "react";

const productPriceData = {
  price: "7800000",
  percentDiscount: "68900000",
  percent: "4",
  title: "گوشی موبایل سامسونگ مدل Galaxy S24 Ultra ",
  englishTitle: "Samsung Galaxy S24 Ultra",
  rate: "4.9",
  comment: "64",
  productColors: [
    {
      title: "سفید",
      value: "#D5D4D4",
    },
    {
      title: "نقره ای",
      value: "#64635F",
    },
    {
      title: "تیتانیوم",
      value: "#383838",
    },
  ],
  attributes: [
    {
      title: "فناوری صفحه‌ نمایش",
      value: "Dymamic LTPO AM0LED 2X",
    },
    {
      title: "نسخه سیستم عامل",
      value: "Android 14",
    },
    {
      title: "رزولوشن دوربین اصلی",
      value: "200 مگاپیکسل",
    },
    {
      title: "اندازه",
      value: "6.8",
    },
    {
      title: "اقلام همراه",
      value: "دفترچه‌ راهنما،کابل Type-C",
    },
  ],
  ratingStats: {
    ratings: {
      5: 45,
      4: 12,
      3: 5,
      2: 1,
      1: 1,
    },
    totalRatings: 64,
    averageRating: 4.9,
  },
};

const images = [
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockProduct.png",
  "/assets/image/mockBlog.png",
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockBlog.png",
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockBlog.png",
  "/assets/image/mockGallerImage.jpg",
  "/assets/image/mockGallerImage.jpg",
];

function SingleProduct() {
  const [isOpenModal, setIsOpenModal] = useState(false);

  const handleOpenModal = () => {
    setIsOpenModal(true);
    document.body.classList.add("overflow-hidden");
  };

  const handleCloseModal = () => {
    setIsOpenModal(false);
    document.body.classList.remove("overflow-hidden");
  };

  return (
    <div className="w-full my-5 flex flex-col">
      <div className="max-w-[1225px] m-auto px-5 xl:px-0 w-full items-start flex gap-5">
        <div className="w-full flex flex-col lg:flex-row gap-5">
          <div className="w-full lg:w-[490px]">
            <SingleProductSlider
              images={images}
              setOpenModal={handleOpenModal}
              showArrows={false}
            />
          </div>
          <ProductDetails
            title={productPriceData.title}
            rate={productPriceData.rate}
            englishTitle={productPriceData.englishTitle}
            comment={productPriceData.comment}
            productColors={productPriceData.productColors}
            attributes={productPriceData.attributes}
          />
        </div>

        <div className="w-2/5 hidden lg:flex">
          <ProductPriceBox
            price={productPriceData.price}
            percentDiscount={productPriceData.percentDiscount}
            percent={productPriceData.percent}
          />
        </div>
      </div>
      <ServiceFeatures />
      <RelatedProduct />
      <div className="max-w-[1225px] m-auto px-5 xl:px-0 w-full flex flex-col items-start lg:flex-row gap-5">
        <ProductInfo ratingStats={productPriceData.ratingStats} />
        <div className="w-2/5 hidden lg:flex">
          <ProductPriceBox
            price={productPriceData.price}
            percentDiscount={productPriceData.percentDiscount}
            percent={productPriceData.percent}
          />
        </div>
      </div>

      <div className="lg:hidden">
        <ProductPriceBox
          price={productPriceData.price}
          percentDiscount={productPriceData.percentDiscount}
          percent={productPriceData.percent}
        />
      </div>
      {isOpenModal && (
        <ProductImagesModal images={images} onClose={handleCloseModal} />
      )}
    </div>
  );
}
export default SingleProduct;
