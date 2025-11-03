import React, { useState, useRef } from "react";
import { Play, BadgeCheck, Star } from "lucide-react";
import VideoThumb from "../../assets/video.png";
import "./TestimonialsSection.css";

const OverlappingCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [offset, setOffset] = useState(0);
  const containerRef = useRef(null);

  const cards = [
    { name: "John Doe", role: "Software Developer", thumbnail: VideoThumb },
    { name: "Jane Smith", role: "UX Designer", thumbnail: VideoThumb },
    { name: "Mike Johnson", role: "Product Manager", thumbnail: VideoThumb },
    { name: "Sarah Williams", role: "Data Scientist", thumbnail: VideoThumb },
  ];

  const handleTouchStart = (e) => {
    setIsDragging(true);
    const x = e.type === "touchstart" ? e.touches[0].clientX : e.clientX;
    setStartX(x);
    setCurrentX(x);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const x = e.type === "touchmove" ? e.touches[0].clientX : e.clientX;
    setCurrentX(x);
    setOffset(x - startX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const diff = currentX - startX;
    const threshold = 50;

    if (diff > threshold) {
      setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    } else if (diff < -threshold) {
      setCurrentIndex((prev) => (prev + 1) % cards.length);
    }

    setOffset(0);
    setStartX(0);
    setCurrentX(0);
  };

  const goToSlide = (index) => setCurrentIndex(index);

  return (
    <div className="carousel-container">
      <div
        ref={containerRef}
        className="carousel-stack"
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="carousel-cards-wrapper">
          {cards.map((card, index) => {
            const position =
              (index - currentIndex + cards.length) % cards.length;
            let transform = "";
            let zIndex = 0;
            let opacity = 0;
            let scale = 1;
            let translateX = 0;

            if (position === 0) {
              translateX = isDragging ? offset * 0.8 : 0;
              transform = `translateX(${translateX}px) translateY(0)`;
              zIndex = 30;
              opacity = 1;
              scale = 1;
            } else if (position === 1) {
              translateX = 40 + (isDragging ? offset * 0.4 : 0);
              transform = `translateX(${translateX}px) translateY(10px)`;
              zIndex = 20;
              opacity = 0.6;
              scale = 0.95;
            } else if (position === 2) {
              translateX = 80 + (isDragging ? offset * 0.2 : 0);
              transform = `translateX(${translateX}px) translateY(20px)`;
              zIndex = 10;
              opacity = 0.3;
              scale = 0.9;
            } else {
              translateX = 120;
              transform = `translateX(${translateX}px) translateY(30px)`;
              zIndex = 0;
              opacity = 0;
              scale = 0.85;
            }

            return (
              <div
                key={index}
                className="carousel-card"
                style={{
                  transform: `${transform} scale(${scale})`,
                  zIndex,
                  opacity,
                  transition: isDragging
                    ? "none"
                    : "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <div className="carousel-card-inner">
                  <img
                    src={card.thumbnail}
                    alt={card.name}
                    className="carousel-card-image"
                  />
                  <div className="carousel-card-overlay">
                    <button className="carousel-play-button">
                      <Play className="carousel-play-icon" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-dots">
        {cards.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      feedback:
        "LaunchPad Labs turned our idea into a working MVP in record time. Couldn't have asked for a smoother process.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-white pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
      <div className="mx-auto w-[min(92vw,1200px)] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dbe9ff] bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-[0_12px_32px_rgba(36,103,255,0.12)] sm:text-sm">
            <span className="inline-flex h-3 w-3 items-center justify-center rounded-full bg-[#2467ff] shadow-[0_0_0_6px_rgba(36,103,255,0.18)]" />
            Testimonials
          </span>

          <h2 className="mt-6 text-[1.55rem] font-semibold leading-tight text-[#101828] sm:text-[1.5rem] lg:text-[1.8rem]">
            What Founders Are Saying About LaunchPad Labs
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <OverlappingCarousel />

          <div className="testimonials-masonry-container">
            <div className="testimonials-masonry">
              {testimonials.map((t, i) => (
                <div key={i} className="testimonial-card-masonry">
                  <div className="flex items-start gap-3">
                    <div className="testimonial-avatar-masonry">
                      <span>{t.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="testimonial-name-masonry">{t.name}</h4>
                        <BadgeCheck className="testimonial-badge-masonry" />
                      </div>
                      <p className="testimonial-role-masonry">{t.role}</p>
                    </div>
                  </div>
                  <p className="testimonial-text-masonry">"{t.feedback}"</p>
                  <div className="testimonial-stars-masonry">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="star-icon" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
