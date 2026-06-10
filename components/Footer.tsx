import { FaLocationArrow } from "react-icons/fa6";
import Image from "next/image";

import { profile, socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`;

/**
 * Contact section: CTA heading, email button, copyright, and social icons from data.
 */
const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10" data-section="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-5 min-h-96">
        <Image
          src="/footer-grid.svg"
          alt="grid"
          fill
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Ready to take <span className="text-purple">your</span> digital
          presence to the next level?
        </h1>
        <div className="text-white-200 md:mt-10 my-5 flex flex-wrap justify-center gap-3 text-center">
          <a href={`mailto:${profile.email}`} className="hover:text-purple">
            {profile.email}
          </a>
          <span>-</span>
          <a href={phoneHref} className="hover:text-purple">
            {profile.phone}
          </a>
          <span>-</span>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple"
          >
            {profile.linkedinLabel}
          </a>
          <span>-</span>
          <span>{profile.location}</span>
        </div>
        <a href={`mailto:${profile.email}`}>
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          Copyright © 2026 Burhan Janjua
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.href}
              aria-label={info.label}
              target={info.href.startsWith("http") ? "_blank" : undefined}
              rel={info.href.startsWith("http") ? "noreferrer" : undefined}
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
            >
              <Image src={info.img} alt="" width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
