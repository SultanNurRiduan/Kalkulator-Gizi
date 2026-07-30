"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";

const slides = [
  {
    image: "/images/Bannerss1.jpg",
    badge: "Layanan Deteksi Gizi Masyarakat",
    titleLight: "Gizi",
    titleAccent: "App",
    subtitle: "Membantu masyarakat Indonesia untuk hidup lebih sehat dan mencegah stunting",
  },
  {
    image: "/images/Bannerss2.jpg",
    badge: "Pemantauan Tumbuh Kembang Balita",
    titleLight: "Cegah",
    titleAccent: "Stunting",
    subtitle: "Deteksi dini masalah gizi sejak usia balita",
  },
  {
    image: "/images/Bannerss3.jpg",
    badge: "Edukasi & Pendampingan Gizi",
    titleLight: "Sehat",
    titleAccent: "Bersama",
    subtitle: "Bergerak bersama masyarakat menuju gizi yang lebih baik",
  },
];

const AUTOPLAY_DELAY = 5000;

export default function BannerHome() {
  const [active, setActive] = useState(0);

  const goTo = useCallback((index) => {
    setActive((index + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Dependency dikosongkan supaya interval tetap konsisten setiap 5 detik,
  // tidak ter-reset saat user klik dot/panah secara manual.
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prevIndex) => (prevIndex + 1) % slides.length);
    }, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, []);

  return (
    // full-bleed: keluar dari padding/max-width parent-nya apapun, tetap mentok ke tepi layar
    <section className="relative w-screen left-1/2 right-1/2 -mx-[50vw]">
      {/* top gradient bar */}
      <div className="w-full h-1.5 bg-gradient-to-r from-primary via-accent to-primary-dark" />

      {/* area gambar */}
      <div className="relative w-full h-[70vh] min-h-[420px] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={`${slide.titleLight} ${slide.titleAccent} - ${slide.subtitle}`}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={80}
              className="object-cover"
            />
            {/* dark overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

            {/* text content */}
            <div className="relative h-full flex flex-col justify-center px-8 md:px-20 max-w-2xl">
              <div className="flex items-center mb-4">
                <span className="h-6 w-1.5 bg-primary mr-3" />
                <span className="bg-primary-dark text-white text-sm md:text-base font-medium px-4 py-2 rounded-sm">
                  {slide.badge}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
                {slide.titleLight}{" "}
                <span className="text-primary">{slide.titleAccent}</span>
              </h1>

              <p className="mt-4 text-white/90 text-base md:text-lg">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* kontrol slide: prev - dots - next, satu baris, overlay di bawah gambar */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Slide sebelumnya"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 hover:bg-primary hover:border-primary flex items-center justify-center text-white shadow-lg cursor-pointer transition-colors shrink-0"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Ke slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  index === active
                    ? "w-8 bg-primary"
                    : "w-2.5 bg-white/60 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Slide berikutnya"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 hover:bg-primary hover:border-primary flex items-center justify-center text-white shadow-lg cursor-pointer transition-colors shrink-0"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}