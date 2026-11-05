import { Image } from "@/types";

type Props = {
  images: Image[];
};

const Carousel = ({ images }: Props) => {
  return (
    <div className="flex items-start gap-8">
      {/* Thumbnails */}
      <div className="flex flex-col gap-2 py-2">
        {images.map((image, i) => (
          <a
            key={image.id}
            href={`#item${i + 1}`}
            className="border-2 hover:border-blue-500"
          >
            <img
              src={image.thumb}
              alt={`Thumbnail ${i + 1}`}
              className="w-[50px] aspect-square object-cover"
              loading="lazy"
            />
          </a>
        ))}
      </div>

      {/* Main Carousel */}
      <div className="carousel w-full">
        {images.map((image, i) => (
          <div
            key={image.id}
            id={`item${i + 1}`}
            className="carousel-item w-full"
          >
            <img
              src={image.large}
              alt={`Image ${i + 1}`}
              className="w-full aspect-square object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;