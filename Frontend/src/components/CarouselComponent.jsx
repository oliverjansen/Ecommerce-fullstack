import React from "react";
import Slider from "react-slick";
import { Card, CardContent } from "./ui/card";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "../css/carousel.css"
import { HeaderLayout } from "../layouts/ContentLayout";
const CarouselComponent = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1, // number of cards visible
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
    <HeaderLayout>
        <div className="w-full h-[500px]">
          <div className="w-full mx-auto h-full">
            <Slider {...settings} className="h-full">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-full">
                  <Card className="h-full mx-2">
                    <CardContent className="flex items-center justify-center bg-green-500 h-full">
                      <span className="text-4xl font-bold">{index + 1}</span>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </Slider>
          </div>
        </div>
    </HeaderLayout>

  );
};

export default CarouselComponent;