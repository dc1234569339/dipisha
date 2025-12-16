import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getOptimizedImagePath } from "../constants";
 // Import your custom CSS file here

function Crousal() {
  const settings = {
    infinite: true,
    speed: 800,
    autoplaySpeed: 5000,
    fade: true,
    arrows: false,
    pauseOnHover: false,
    autoplay: true,
  };
  return (
    <Slider {...settings} className="slider">
      <div className="slider-item">
        <img
          alt="Hero"
          src={
           getOptimizedImagePath("hero.png")
          }
          className="heroimg"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
      <div className="slider-item">
        <img
          alt="Hero"
          src={
            getOptimizedImagePath("hero1.jpg")
          }
          className="heroimg"
          draggable="false"
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
     
    </Slider>
  );
}

export default Crousal;