"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/store-reception.png",
    alt: "高端宠物洗护店接待与主人等候区",
    title: "接待等候区"
  },
  {
    src: "/assets/store-bathing-spa.png",
    alt: "高端宠物洗护店透明洗护与 SPA 区",
    title: "透明洗护区"
  },
  {
    src: "/assets/store-drying-styling.png",
    alt: "高端宠物洗护店低噪吹干与美容造型区",
    title: "低噪造型区"
  }
];

export function StoreCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % slides.length);
    }, 4600);

    return () => window.clearInterval(timer);
  }, []);

  const showSlide = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  return (
    <div className="relative min-h-[440px] overflow-hidden rounded-lg bg-leaf-50 shadow-soft md:min-h-[540px]">
      {slides.map((slide, index) => (
        <Image
          alt={slide.alt}
          className={`object-cover transition-opacity duration-500 ${index === current ? "opacity-100" : "opacity-0"}`}
          fill
          key={slide.src}
          priority={index === 0}
          sizes="(max-width: 768px) 100vw, 520px"
          src={slide.src}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/68 to-transparent p-5 text-white">
        <p className="text-sm font-semibold text-white/80">门店环境</p>
        <h3 className="text-2xl font-extrabold">{slides[current].title}</h3>
      </div>
      <button
        className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg bg-white/92 text-ink shadow-lg transition hover:bg-white"
        type="button"
        aria-label="上一张环境图"
        onClick={() => showSlide(current - 1)}
      >
        <ChevronLeft className="size-5" />
      </button>
      <button
        className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg bg-white/92 text-ink shadow-lg transition hover:bg-white"
        type="button"
        aria-label="下一张环境图"
        onClick={() => showSlide(current + 1)}
      >
        <ChevronRight className="size-5" />
      </button>
      <div className="absolute right-5 top-5 flex gap-2" aria-label="环境图切换">
        {slides.map((slide, index) => (
          <button
            aria-label={`查看${slide.title}`}
            className={`h-2.5 rounded-full transition-all ${index === current ? "w-8 bg-white" : "w-2.5 bg-white/55"}`}
            key={slide.src}
            type="button"
            onClick={() => showSlide(index)}
          />
        ))}
      </div>
    </div>
  );
}
