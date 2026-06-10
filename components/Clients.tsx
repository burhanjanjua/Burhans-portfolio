"use client";

import React from "react";

import { achievements, certifications, education } from "@/data";
import FullCvModal from "./FullCvModal";
import { InfiniteMovingCards } from "./ui/InfiniteCards";

/** Credentials section: horizontally scrolling education, certification, and achievement cards. */
const Clients = () => {
  const [open, setOpen] = React.useState(false);
  const cards = [
    ...education.map((item) => ({
      quote: `${item.degree} - ${item.date} - ${item.location}`,
      name: item.school,
      title: "Education",
    })),
    ...certifications.map((item) => ({
      quote: item,
      name: "Certification",
      title: "Professional development",
    })),
    ...achievements.map((item) => ({
      quote: item,
      name: "Achievement",
      title: "Recognition",
    })),
  ];

  return (
    <section data-section="credentials" className="py-20">
      <h1 className="heading">
        Education, certifications
        <span className="text-purple"> & achievements</span>
      </h1>

      <div className="flex flex-col items-center max-lg:mt-10">
        <div
          // remove bg-white dark:bg-black dark:bg-grid-white/[0.05], h-[40rem] to 30rem , md:h-[30rem] are for the responsive design
          className="h-[50vh] md:h-[30rem] rounded-md flex flex-col antialiased  items-center justify-center relative overflow-hidden"
        >
          <InfiniteMovingCards
            items={cards}
            direction="right"
            speed="slow"
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative -mt-8 inline-flex h-12 overflow-hidden rounded-lg p-[1px] focus:outline-none"
        >
          <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
          <span className="inline-flex h-full w-full items-center justify-center rounded-lg bg-slate-950 px-7 text-sm font-bold text-white backdrop-blur-3xl">
            View full CV content
          </span>
        </button>
      </div>

      <FullCvModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
};

export default Clients;
