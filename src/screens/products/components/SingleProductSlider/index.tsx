"use client";
import Button from "@/components/ui/Button";
import ArrowUp from "@/components/ui/Icons/ArrowUp";
import Gallery from "@/components/ui/Icons/Gallery";
import Heart from "@/components/ui/Icons/Heart";
import Share from "@/components/ui/Icons/Share";
import { toPersianNumber } from "@/utils/addCommas";
import Image from "next/image";
import { FC, useState, useRef, useEffect } from "react";

interface ISliderProps {
  setOpenModal?: () => void;
  showArrows: boolean;
  images: string[];
}

const SingleProductSlider: FC<ISliderProps> = ({
  showArrows,
  setOpenModal,
  images,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default behavior (e.g., text selection)
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault(); // Prevent default behavior

    const currentX = e.clientX;
    const dragDistance = currentX - startX;

    // Adjust the threshold for better responsiveness
    if (dragDistance > 50) {
      prevSlide();
      setIsDragging(false); // Reset dragging state after slide change
    } else if (dragDistance < -50) {
      nextSlide();
      setIsDragging(false); // Reset dragging state after slide change
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    window.addEventListener("mouseup", handleGlobalMouseUp);
    return () => window.removeEventListener("mouseup", handleGlobalMouseUp);
  }, [isDragging]);

  return (
    <div className="w-full flex flex-col items-center">
      <div className="relative w-full ">
        <div
          ref={sliderRef}
          className="overflow-hidden w-full lg:w-full flex justify-center lg:border rounded-2xl relative"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
        >
          <Image
            width={800}
            height={800}
            src={images[currentIndex]}
            alt="Selected"
            className="lg:w-full w-[190px]  h-[192px] lg:h-[321px] object-cover"
          />
          <div className="absolute top-4 right-3 flex lg:flex-col gap-[5px]">
            <Button className="p-1 bg-neutral-100">
              <Heart size={16} color="#000" />
            </Button>

            <Button className="p-1 bg-neutral-100">
              <Share size={16} color="#000" />
            </Button>
          </div>

          <div className="absolute bottom-4 right-3 flex lg:hidden items-center justify-center px-1 bg-neutral-100 rounded-sm">
            <p className="text-xs leading-3">
              {toPersianNumber(`${images?.length ?? 0} / ${currentIndex + 1}`)}
            </p>
            <Button className="p-1 bg-transparent">
              <Gallery size={16} color="#000" />
            </Button>
          </div>
        </div>
        {showArrows && (
          <>
            <button
              onClick={prevSlide}
              className="absolute -left-10 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md"
            >
              <ArrowUp className="-rotate-90" color="#000" size={16} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute -right-10 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md"
            >
              <ArrowUp className="rotate-90" color="#000" size={16} />
            </button>
          </>
        )}
      </div>
      <div className="hidden lg:flex justify-center gap-1 mt-4">
        {images.slice(0, 3).map((src, index) => (
          <Image
            key={index}
            src={src}
            width={800}
            height={800}
            alt="Thumbnail"
            className={`w-[73px] h-[81px] object-cover rounded-md cursor-pointer border-2 transition-all ${
              index === currentIndex ? "border-blue-500" : "border-transparent"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
        <Button
          onClick={setOpenModal}
          className="w-[73px] h-[81px] flex items-center justify-center text-xs bg-transparent text-neutral-700 border rounded-md"
        >
          ...
        </Button>
      </div>
    </div>
  );
};

export default SingleProductSlider;
