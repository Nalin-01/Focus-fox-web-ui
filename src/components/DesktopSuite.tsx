import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface DesktopSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  quote: string;
  description: string;
  bgColor: string;
}

const DESKTOP_SLIDES: DesktopSlide[] = [
  {
    id: "active-subjects",
    image: "/image 2.png",
    alt: "FocusFox Desktop — Active Subjects Dashboard",
    title: "Active Subjects",
    quote: "“All subjects at one place”",
    description: "Track your semester courses, monitor topic progression, and manage study goals from an all-in-one centralized dashboard.",
    bgColor: "#FAF0DF",
  },
  {
    id: "algo-code",
    image: "/image 4.png",
    alt: "FocusFox Desktop — Algo & Code Dark Theme",
    title: "Algo & Code",
    quote: "“Master DSA with focused coding environments”",
    description: "Practice curated algorithm challenges with synchronized LeetCode problems, multi-language solutions, and deep dark mode aesthetics.",
    bgColor: "#0F1117",
  },
  {
    id: "hub-developers",
    image: "/image 5.png",
    alt: "FocusFox Desktop — Hub & Developers",
    title: "About & Community",
    quote: "“Built by engineers, designed for creators”",
    description: "Explore the core mission, platform insights, and developer network building the next-generation workspace for modern students.",
    bgColor: "#FAF0DF",
  },
];

export default function DesktopSuite() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  }, [isAnimating]);

  const handlePrev = useCallback(() => {
    const nextIdx = (currentIndex - 1 + DESKTOP_SLIDES.length) % DESKTOP_SLIDES.length;
    goToSlide(nextIdx);
  }, [currentIndex, goToSlide]);

  const handleNext = useCallback(() => {
    const nextIdx = (currentIndex + 1) % DESKTOP_SLIDES.length;
    goToSlide(nextIdx);
  }, [currentIndex, goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext]);

  const activeSlide = DESKTOP_SLIDES[currentIndex];

  return (
    <section className="py-24 px-6 relative" id="about">
      <div className="max-w-[1240px] mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#15191A] mb-4">
            Powerful Desktop Suite
          </h2>
          <p className="text-[#62594F] text-base sm:text-lg font-medium leading-relaxed max-w-2xl mx-auto">
            For when you need the full screen real estate, Focus Fox Desktop is a powerhouse of productivity, featuring advanced keyboard shortcuts and multi-window support.
          </p>
        </div>

        {/* Laptop Mockup Container */}
        <div className="relative max-w-[1000px] mx-auto mb-10">
          <div className="relative w-full aspect-[1131/631] select-none filter drop-shadow-2xl">
            {/* Outer Laptop Chassis Frame */}
            <img
              src="/laptop.png"
              alt="Focus Fox Laptop Frame"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none z-10"
            />

            {/* Inner Screen Display (positioned on top of the laptop chassis display area) */}
            <div 
              className="absolute overflow-hidden rounded-t-[4px] sm:rounded-t-[8px] z-20 transition-colors duration-500"
              style={{
                top: "9.98%",
                left: "10.17%",
                width: "79.66%",
                height: "84.47%",
                backgroundColor: activeSlide.bgColor,
              }}
            >
              {DESKTOP_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-out ${
                    idx === currentIndex
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-[1.02] pointer-events-none z-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button
            onClick={handlePrev}
            aria-label="Previous desktop preview"
            className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-[#15191A] hover:bg-black/5 active:scale-95 transition-all shadow-sm bg-transparent cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2.5 px-2">
            {DESKTOP_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to ${slide.title}`}
                className={`transition-all duration-300 rounded-full cursor-pointer ${
                  idx === currentIndex
                    ? "w-7 h-2.5 bg-[#15191A]"
                    : "w-2.5 h-2.5 bg-[#15191A]/25 hover:bg-[#15191A]/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next desktop preview"
            className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-[#15191A] hover:bg-black/5 active:scale-95 transition-all shadow-sm bg-transparent cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Feature Text & 1-line Description */}
        <div className="text-center max-w-2xl mx-auto min-h-[90px] flex flex-col items-center justify-center">
          <h3 
            key={`quote-${currentIndex}`}
            className="font-heading text-2xl sm:text-3xl lg:text-[32px] font-extrabold text-[#15191A] tracking-tight mb-2.5 animate-fadeIn"
          >
            {activeSlide.quote}
          </h3>
          <p 
            key={`desc-${currentIndex}`}
            className="text-[#62594F] text-sm sm:text-base font-medium leading-relaxed max-w-xl animate-fadeIn"
          >
            {activeSlide.description}
          </p>
        </div>

      </div>
    </section>
  );
}

