
import { motion, useReducedMotion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";
import experience from "../data/experience";

function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My career journey
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Professional Experience
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            My professional journey in software testing,
            quality assurance and continuous improvement.
          </p>
        </div>

        {/* Career timeline */}
        <div className="relative max-w-5xl mx-auto border-l-2 border-slate-800 ml-4 sm:mx-auto pl-7 sm:pl-10">

          {experience.map((job, index) => (
            <motion.article
              key={job.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
              }}
              className={`relative ${
                index === experience.length - 1 ? "" : "mb-10"
              }`}
            >

              {/* Timeline icon */}
              <div className="absolute -left-[45px] sm:-left-[58px] top-6 w-8 h-8 flex items-center justify-center rounded-full bg-[#111827] border-2 border-teal-400">
                <FaBriefcase className="text-teal-400 text-xs" />
              </div>

              {/* Experience card */}
              <div className="bg-[#111827] border border-slate-800 rounded-xl p-5 sm:p-8 hover:border-teal-400/50 transition-colors">

                {/* Employment period */}
                <div className="flex flex-wrap items-center gap-4 text-sm text-teal-400 mb-4">
                  <span className="inline-flex items-center gap-2">
                    <FaCalendarAlt />
                    {job.duration}
                  </span>

                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <FaMapMarkerAlt />
                    {job.location}
                  </span>
                </div>

                {/* Role and company */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-100">
                  {job.role}
                </h3>
            <a
                href={job.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 font-medium mt-2 hover:text-teal-400 hover:underline transition-colors"
            >
                {job.company}
                <FaExternalLinkAlt className="text-xs" />
            </a>


                {/* Responsibilities */}
                <ul className="space-y-3 mt-6">
                  {job.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-slate-400 leading-relaxed text-sm sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-2.5 shrink-0"
                      />

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs sm:text-sm px-3 py-1.5 rounded-md bg-teal-400/5 border border-teal-400/15 text-teal-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
