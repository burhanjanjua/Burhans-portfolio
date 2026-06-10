"use client";

import React from "react";
import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";

import { otherProjects, projectCards, projectGroups } from "@/data";
import ContentModal from "./ContentModal";
import FullCvModal from "./FullCvModal";
import { PinContainer } from "./ui/Pin";

const RecentProjects = () => {
  const [selectedId, setSelectedId] = React.useState<number | null>(null);
  const [cvOpen, setCvOpen] = React.useState(false);
  const selected = projectCards.find((item) => item.id === selectedId);

  return (
    <section data-section="projects" className="py-20">
      <h1 className="heading">
        A focused selection of <span className="text-purple">project work</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projectCards.map((item, index) => (
          <div
            className="scroll-card-reveal lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            style={{ animationDelay: `${index * 110}ms` }}
            key={item.id}
          >
            <PinContainer title={item.title} href={item.link}>
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <Image src="/bg.png" alt="project background" fill />
                </div>
                <Image
                  src={item.img}
                  alt={`${item.title} project screenshot`}
                  width={384}
                  height={200}
                  className="z-10 absolute bottom-0"
                />
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {item.title}
              </h1>

              <p
                className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
                style={{ color: "#BEC1DD", margin: "1vh 0" }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={icon}
                      className="border border-white/[.2] rounded-full bg-black lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{ transform: `translateX(-${5 * index + 2}px)` }}
                    >
                      <Image
                        src={icon}
                        alt=""
                        width={20}
                        height={20}
                        className="p-2"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className="flex lg:text-xl md:text-xs text-sm text-purple font-bold"
                  >
                    View details
                  </button>
                  <FaLocationArrow className="ms-3" color="#CBACF9" />
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-center">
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
        title="Project archive"
        eyebrow="CV project work"
        onClose={() => setSelectedId(null)}
      >
        {selected && (
          <>
            <div>
              <h3 className="text-2xl font-bold text-white">
                Focused project areas
              </h3>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {projectCards.map((project) => (
                  <div
                    key={project.id}
                    className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5"
                  >
                    <h4 className="font-bold text-white">{project.title}</h4>
                    <p className="mt-2 leading-7">{project.des}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {projectGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-2xl font-bold text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 leading-7">{group.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {group.sites.map((site) => (
                      <a
                        key={site}
                        href={`https://${site}`}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg bg-white/[0.06] px-4 py-2 text-sm font-semibold text-purple transition hover:bg-white/[0.1]"
                      >
                        {site}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {otherProjects.length > 0 && (
              <ul className="space-y-4">
                {otherProjects.map((note) => (
                  <li key={note} className="flex gap-3 text-base leading-7">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </ContentModal>
      <FullCvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  );
};

export default RecentProjects;
