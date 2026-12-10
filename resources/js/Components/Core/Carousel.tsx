import { useRef } from "react";
import { Image } from "@/types";

type Props = {
  images: Image[];
};

const Carousel = ({ images }: Props) => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollTo = (index: number) => {
    if (!carouselRef.current) return;

    const item = carouselRef.current.children[index] as HTMLElement;

    carouselRef.current.scrollTo({
      left: item.offsetLeft,
      behavior: "smooth",
    });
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
            className="border-2 hover:border-blue-500"
          >
            <img
              src={image.thumb}
              alt={`Thumbnail ${i + 1}`}
              className="w-[50px] aspect-square object-cover"
            />
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div
        ref={carouselRef}
        className="carousel w-full scroll-smooth"
      >
        {images.map((image) => (
          <div key={image.id} className="carousel-item w-full">
            <img
              src={image.large}
              alt=""
              className="w-full aspect-square object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;