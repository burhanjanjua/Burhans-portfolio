import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";

import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { profile } from "@/data";

const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`;

/**
 * Hero section: spotlights, grid background, tagline, animated headline,
 * short intro, and CTA button that scrolls to #about.
 */
const Hero = () => {
  return (
    <section className="relative left-1/2 min-h-screen w-screen -translate-x-1/2 overflow-hidden pb-20 pt-36">
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="absolute inset-0 flex h-full w-full items-center justify-center bg-black-100 bg-grid-white/[0.03]"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center bg-black-100 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="relative my-20 z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full max-w-2xl flex flex-col items-start justify-center text-left">
          <p className="uppercase tracking-widest text-xs text-left text-blue-100 max-w-80">
            {profile.location} - {profile.role}
          </p>

          <TextGenerateEffect
            words={profile.headline}
            className="text-left text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="mb-4 max-w-4xl text-left text-sm md:tracking-wider md:text-lg lg:text-xl text-white-100">
            {profile.shortSummary}
          </p>

          <div className="flex flex-wrap justify-start gap-3 text-sm text-white-100">
            <a href={`mailto:${profile.email}`} className="hover:text-purple">
              {profile.email}
            </a>
            <a href={phoneHref} className="hover:text-purple">
              {profile.phone}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple"
            >
              {profile.linkedinLabel}
            </a>
          </div>

          <a href="#about">
            <MagicButton
              title="Show my work"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>

        <div className="flex w-full max-w-lg justify-center lg:justify-end">
          <Image
            src="/hero-portrait.png"
            alt="Burhan Janjua portrait"
            width={1080}
            height={1920}
            priority
            className="h-auto w-full max-w-md rounded-3xl object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
