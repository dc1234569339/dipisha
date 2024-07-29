import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
 // Import your custom CSS file here

function Crousal() {
  const settings = {
    infinite: true,
    speed: 500,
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
            "hero.png"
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
            "hero1.png"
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