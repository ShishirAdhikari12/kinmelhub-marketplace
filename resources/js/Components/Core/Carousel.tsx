import { useRef, useState } from "react";
import { Image } from "@/types";

type Props = {
  images: Image[];
};

const Carousel = ({ images }: Props) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = (index: number) => {
    if (!carouselRef.current) return;

    const item = carouselRef.current.children[index] as HTMLElement;

    carouselRef.current.scrollTo({
      left: item.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  return (
    <div className="flex items-start gap-8">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2 py-2">
        {images.map((image, i) => (
          <button
            key={image.id}
            type="button"
            onClick={() => scrollTo(i)}
            className={`overflow-hidden rounded-md border-2 transition-all duration-200 ${
              activeIndex === i
                ? "border-primary ring-primary/30 ring-2"
                : "border-base-300 hover:border-primary"
            }`}
          >
            <img
              src={image.thumb}
              alt={`Thumbnail ${i + 1}`}
              className={`aspect-square w-[50px] object-cover transition-opacity ${
                activeIndex === i ? "opacity-100" : "opacity-70 hover:opacity-100"
              }`}
            />
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div ref={carouselRef} className="carousel w-full scroll-smooth">
        {images.map((image) => (
          <div key={image.id} className="carousel-item w-full">
            <img
              src={image.large}
              alt=""
              className="aspect-square w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;