"use client";

import { useState, useEffect } from "react";

const images = [
  {
    src: "/images/chotamatka.webp",
    alt: "Tiger",
    title: "Known as Chota Matka",
    info: "Chhota Matka (T-126) is a legendary, heavily scarred male Royal Bengal tiger in the Tadoba-Andhari Tiger Reserve in Maharashtra, India and Born in 2016 .",
  },
  {
    src: "/images/bajrang.jpg",
    alt: "Tiger",
    title: "Remembered As Bajrang",
    info: "The name Bajrang refers to highly dominant, legendary male Bengal tigers that have roamed two of India's most famous wildernesses: Bandhavgarh National Park in Madhya Pradesh and born in 2011.",
  },
];

export default function AnimalCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-md aspect-square rounded-2xl overflow-hidden shadow-lg bg-[#EFE9DE]">
      {images.map((img, i) => (
        <div
          key={img.src}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover"
          />

          {/* Info overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-10">
            <h3 className="text-white font-bold text-lg">{img.title}</h3>
            <p className="text-white/85 text-sm">{img.info}</p>
          </div>
        </div>
      ))}

      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === index ? "bg-[#E8A33D]" : "bg-white/60"
            }`}
            aria-label={`Show ${images[i].title}`}
          />
        ))}
      </div>
    </div>
  );
}