"use client";
import { ReactNode } from "react";
import Slider from "react-slick";

interface Props {
  children: ReactNode;
  slidesToShow?: number;
}

export default function CardCarousel({ children, slidesToShow = 1.19 }: Props) {
  const settings = {
    className: "center",
    infinite: false,
    centerPadding: "20px",
    slidesToShow: slidesToShow,
    swipeToSlide: true,
    afterChange: function (index: number) {
      console.log(
        `Slider Changed to: ${index + 1}, background: #222; color: #bada55`,
      );
    },
  };

  return (
    <div className="w-full rounded overflow-hidden">
      <Slider {...settings}>{children}</Slider>
    </div>
  );
}
