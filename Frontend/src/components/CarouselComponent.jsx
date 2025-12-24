import React from "react";
import Slider from "react-slick";
import { Card, CardContent } from "./ui/card";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "../css/carousel.css"
const CarouselComponent = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2, // number of cards visible
    slidesToScroll: 1,
    arrows: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <Slider {...settings}>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="px-2">
            <Card>
              <CardContent className="flex items-center justify-center h-48">
                <span className="text-4xl font-bold">{index + 1}</span>
              </CardContent>
            </Card>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default CarouselComponent;