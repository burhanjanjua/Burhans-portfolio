"use client";

import {
  achievements,
  certifications,
  education,
  profile,
  skillCategories,
} from "@/data";
import ContentModal from "./ContentModal";

const FullCvModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  return (
    <ContentModal
      open={open}
      title="Full CV content"
      eyebrow={profile.name}
      onClose={onClose}
    >
      <section>
        <h3 className="text-2xl font-bold text-white">Profile</h3>
        <p className="mt-3 leading-8">{profile.summary}</p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
          <a
            className="rounded-lg bg-white/[0.06] px-4 py-2 text-purple"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
          <a
            className="rounded-lg bg-white/[0.06] px-4 py-2 text-purple"
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
          >
            {profile.phone}
          </a>
          <a
            className="rounded-lg bg-white/[0.06] px-4 py-2 text-purple"
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            {profile.linkedinLabel}
          </a>
          <span className="rounded-lg bg-white/[0.06] px-4 py-2">
            {profile.location}
          </span>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-white">Skills</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5"
            >
              <h4 className="font-bold text-white">{category.title}</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-white/[0.06] px-3 py-1.5 text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-white">Education</h3>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {education.map((item) => (
            <div
              key={item.school}
              className="rounded-xl border border-white/[0.1] bg-white/[0.03] p-5"
            >
              <h4 className="font-bold text-white">{item.school}</h4>
              <p className="mt-2">{item.degree}</p>
              <p className="mt-2 text-sm text-purple">
                {item.date} - {item.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-white">Certifications</h3>
        <ul className="mt-5 space-y-3">
          {certifications.map((item) => (
            <li key={item} className="flex gap-3 leading-7">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-white">Achievements</h3>
        <ul className="mt-5 space-y-3">
          {achievements.map((item) => (
            <li key={item} className="flex gap-3 leading-7">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-purple" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </ContentModal>
  );
};

export default FullCvModal;
