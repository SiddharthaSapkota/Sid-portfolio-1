
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
} from "react-icons/fa";

import { education } from "../data/education";

function Education() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="education" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-8">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My Academic Journey
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Education
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Building a strong academic foundation and continuously
            expanding my knowledge in information technology.
          </p>
        </div>

        {/* Education cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 gap-4">

          {education.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              className={`bg-[#111827] rounded-xl p-5 border transition-colors hover:border-teal-400/60 ${
                item.current
                  ? "border-teal-400/30"
                  : "border-slate-800"
              }`}
            >

              {/* Icon and status */}
              <div className="flex items-center justify-between gap-3 mb-4">

                <div className="w-11 h-11 shrink-0 rounded-lg bg-teal-400/10 flex items-center justify-center">
                  <FaGraduationCap className="text-teal-400 text-2xl" />
                </div>

                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${
                    item.current
                      ? "bg-teal-400/10 text-teal-400 border border-teal-400/20"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {item.status}
                </span>

              </div>

              {/* Degree */}
              <h3 className="text-lg md:text-xl font-semibold text-slate-100 mb-2">
                {item.degree}
              </h3>

              {/* Institution */}
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-teal-400 font-medium text-sm md:text-base hover:text-teal-300 hover:underline transition-colors"
              >
                {item.institution}
                <FaExternalLinkAlt className="text-xs shrink-0" />
              </a>

              {/* University affiliation */}
              {item.affiliation && (
                <p className="text-slate-400 text-sm mt-1">
                  {item.affiliation}
                </p>
              )}

              {/* Duration and location */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-sm text-slate-400">

                <span className="flex items-center gap-2">
                  <FaCalendarAlt className="text-teal-400 text-xs shrink-0" />
                  {item.duration}
                </span>

                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-teal-400 text-xs shrink-0" />
                  {item.location}
                </span>

              </div>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-relaxed text-justify mt-4">
                {item.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-slate-800">

                {item.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="text-xs font-medium text-teal-300 bg-teal-400/5 border border-teal-400/15 px-2.5 py-1 rounded-md"
                  >
                    {highlight}
                  </span>
                ))}

              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Education;
