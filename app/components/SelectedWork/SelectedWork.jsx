"use client";
import { useState } from "react";
import TiltedCard from "../TiltedCard";
import MiniPlayer from "../MiniPlayer/MiniPlayer";

const works = [
  {
    name: "département",
    category: "Composition",
    year: "2026",
    by: ["aarin", "adam_theory", "bahamas"],
    image: "/cover/departement_cover.png",
    audio: "/audio/departement.wav",
  },
  {
    name: "la faille",
    category: "Mixing",
    year: "2026",
    by: ["aarin", "adam_theory", "bahamas"],
    image: "/cover/departement_cover.png",
    audio: "/audio/la_faille.wav",
  },
  {
    name: "agonie",
    category: "Sound Identity",
    year: "2026",
    by: ["aarin", "bahamas", "forfaith"],
    image: "/cover/agonie_cover.png",
    audio: "/audio/agonie.mp3",
  },
  {
    name: "Mr.Nobody",
    category: "Sound Identity",
    year: "2026",
    by: ["6ilverr"],
    image: "/cover/mr_nobody_cover.png",
    audio: "/audio/mr_nobody.wav",
  },
];

export default function SelectedWork() {
  const [currentTrack, setCurrentTrack] = useState(null);

  return (
    <section className="px-4 sm:px-8 py-16 sm:py-20 bg-white" id="projets">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-stone-900 mb-10 sm:mb-14 text-center sm:text-left">
          Selected Work
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {works.map((work) => (
            <div
              key={work.name}
              className="flex flex-col items-center sm:items-start cursor-pointer"
              onClick={() => setCurrentTrack(work)}
            >
              <TiltedCard
                imageSrc={work.image}
                altText={work.name}
                captionText={work.name}
                containerHeight="300px"
                containerWidth="300px"
                imageHeight="300px"
                imageWidth="300px"
                rotateAmplitude={12}
                scaleOnHover={1.05}
                showMobileWarning={false}
                showTooltip
                displayOverlayContent
                overlayContent={
                  <p className="text-black font-light text-sm drop-shadow-lg bg-white px-3 py-1 rounded-md m-6">
                    {work.name}
                  </p>
                }
              />
              <div className="mt-4 text-center sm:text-left">
                <h3 className="text-md font-medium text-stone-900">
                  {work.by.join(", ")}
                </h3>
                <p className="text-stone-500 text-sm mt-0.5">
                  {work.category} · {work.year}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <MiniPlayer
        track={currentTrack}
        onClose={() => setCurrentTrack(null)}
      />
    </section>
  );
}