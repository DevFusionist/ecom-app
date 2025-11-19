import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

type Slide = { img: string; title: string; subtitle: string };

// Animate caption on slide change using Ionic animations
import { createAnimation } from "@ionic/react";

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const swiperRef = useRef<any>(null);

  const animateCaption = () => {
    const active = document.querySelector(".swiper-slide-active .hero-text") as HTMLElement | null;
    if (!active) return;
    createAnimation()
      .addElement(active)
      .duration(320)
      .easing("ease-out")
      .fromTo("opacity", "0", "1")
      .fromTo("transform", "translateY(6px)", "translateY(0)")
      .play();
  };

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 2500 }}
      pagination={{ clickable: true }}
      loop={true}
      className="hero-slider"
      onAfterInit={() => animateCaption()}
      onSlideChange={() => animateCaption()}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div
            className="hero-slide"
            style={{ backgroundImage: `url(${slide.img})` }}
          >
            <div className="hero-overlay">
              <div className="hero-text">
                <h1>{slide.title}</h1>
                <p>{slide.subtitle}</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
