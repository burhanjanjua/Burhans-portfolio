"use client";

import React from "react";
import Image from "next/image";

import { workExperience } from "@/data";
import ContentModal from "./ContentModal";
import FullCvModal from "./FullCvModal";
import { Button } from "./ui/MovingBorders";

/**
 * Work experience section: grid of cards with animated borders, thumbnail, title, and description.
 */
const Experience = () => {
  const [selectedId, setSelectedId] = React.useState<number | null>(null);
  const [cvOpen, setCvOpen] = React.useState(false);
  const selected = workExperience.find((item) => item.id === selectedId);

  return (
    <section data-section="experience" className="py-20 w-full">
      <h1 className="heading">
        Professional <span className="text-purple">experience</span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {workExperience.slice(0, 4).map((card, index) => (
          <Button
            key={card.id}
            type="button"
            onClick={() => setSelectedId(card.id)}
            containerClassName="scroll-card-reveal"
            duration={12000 + card.id * 700}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem* 0.96)`,
              animationDelay: `${index * 100}ms`,
            }}
            className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800 transition hover:border-purple"
          >
            <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
              <Image
                src={card.thumbnail}
                alt={card.thumbnail}
                width={128}
                height={128}
                className="lg:w-32 md:w-20 w-16"
              />
              <div className="lg:ms-5">
                <h1 className="text-start text-xl md:text-2xl font-bold">
                  {card.title}
                </h1>
                <p className="text-start text-purple mt-2 font-semibold">
                  {card.company} - {card.date}
                </p>
                <p className="text-start text-white-100 mt-3 font-semibold">
                  {card.shortDesc}
                </p>
                <p className="mt-5 text-start text-sm font-bold text-purple">
                  View details
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => setCvOpen(true)}
          className="relative inline-flex h-12 overflow-hidden rounded-lg p-[1px] focus:outline-none"
        >
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-bold text-white backdrop-blur-3xl">
            View full CV content
          </span>
        </button>
      </div>

      <ContentModal
        open={Boolean(selected)}
        title={selected ? selected.title : "Experience"}
        eyebrow={
          selected
            ? `${selected.company} - ${selected.date} - ${selected.location}`
            : undefined
        }
        onClose={() => setSelectedId(null)}
      >
        {selected && (
          <ul className="space-y-4">
            {selected.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-base leading-7">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </ContentModal>
      <FullCvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
};

export default Experience;
