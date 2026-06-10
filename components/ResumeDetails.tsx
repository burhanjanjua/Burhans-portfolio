import {
  achievements,
  certifications,
  education,
  otherProjects,
  projectGroups,
  skillCategories,
  workExperience,
} from "@/data";
import type { ReactNode } from "react";

const ResumeDetails = () => {
  return (
    <section data-section="skills" className="w-full py-20">
      <h1 className="heading">
        Detailed <span className="text-purple">CV content</span>
      </h1>

      <h2 className="mt-12 text-2xl font-bold text-white">Skills</h2>
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="rounded-2xl border border-white/[0.1] bg-[rgb(4,7,29)] p-5"
          >
            <h2 className="text-lg font-bold text-white">{category.title}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg bg-[#10132E] px-3 py-2 text-xs text-white-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-20 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
        <ManagedPanel title="Full professional experience">
          {workExperience.map((role) => (
            <div key={`${role.company}-${role.title}`} className="mb-6 last:mb-0">
              <h3 className="text-lg font-bold text-white">{role.title}</h3>
              <p className="text-purple">
                {role.company} - {role.date}
              </p>
              <p className="text-sm text-white-100">{role.location}</p>
              <ul className="mt-3 space-y-2 text-sm text-white-100">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>- {bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </ManagedPanel>

        <ManagedPanel title="Project archive">
          {projectGroups.map((group) => (
            <div key={group.title} className="mb-6 last:mb-0">
              <h3 className="text-lg font-bold text-white">{group.title}</h3>
              <p className="mt-1 text-sm text-white-100">{group.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.sites.map((site) => (
                  <a
                    key={site}
                    href={`https://${site}`}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-[#10132E] px-3 py-2 text-xs text-purple hover:text-white"
                  >
                    {site}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <h3 className="mt-8 text-lg font-bold text-white">Other projects</h3>
          <ul className="mt-3 space-y-2 text-sm text-white-100">
            {otherProjects.map((project) => (
              <li key={project}>- {project}</li>
            ))}
          </ul>
        </ManagedPanel>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <InfoPanel title="Education">
          {education.map((item) => (
            <div key={`${item.school}-${item.degree}`} className="mb-5 last:mb-0">
              <h3 className="font-bold text-white">{item.school}</h3>
              <p className="text-purple">{item.degree}</p>
              <p className="text-sm text-white-100">
                {item.date} - {item.location}
              </p>
            </div>
          ))}
        </InfoPanel>

        <InfoPanel title="Certifications">
          <ul className="space-y-3 text-sm text-white-100">
            {certifications.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </InfoPanel>

        <InfoPanel title="Achievements">
          <ul className="space-y-3 text-sm text-white-100">
            {achievements.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </InfoPanel>
      </div>
    </section>
  );
};

const ManagedPanel = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <details className="rounded-2xl border border-white/[0.1] bg-[rgb(4,7,29)] p-6">
      <summary className="cursor-pointer text-xl font-bold text-white marker:text-purple">
        {title}
      </summary>
      <div className="mt-6">{children}</div>
    </details>
  );
};

const InfoPanel = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  return (
    <div className="rounded-2xl border border-white/[0.1] bg-[rgb(4,7,29)] p-6">
      <h2 className="mb-5 text-xl font-bold text-white">{title}</h2>
      {children}
    </div>
  );
};

export default ResumeDetails;
