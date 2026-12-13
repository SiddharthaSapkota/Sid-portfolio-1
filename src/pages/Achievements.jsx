
import { motion, useReducedMotion } from "framer-motion";
import {
  FaTrophy,
  FaGlobe,
  FaAward,
  FaExternalLinkAlt,
} from "react-icons/fa";

import {
  achievements,
  certifications,
} from "../data/achievements";

function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="achievements" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-8">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Recognition & Continuous Learning
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Achievements & Certifications
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Recognition of my software testing capabilities
            and commitment to continuous professional development.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">

          {/* Achievement cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {achievements.map((achievement, index) => {
              const isNational = achievement.type === "national";
              const Icon = isNational ? FaTrophy : FaGlobe;

              const accent = isNational
                ? "text-amber-400"
                : "text-blue-400";

              return (
                <motion.a
                  key={achievement.id}
                  href={achievement.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${achievement.title} credential`}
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
                  className={`group flex flex-col bg-[#111827] rounded-xl p-5 border transition-colors ${
                    isNational
                      ? "border-amber-400/30 hover:border-amber-400"
                      : "border-blue-400/20 hover:border-blue-400"
                  }`}
                >

                  {/* Achievement icon */}
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      isNational
                        ? "bg-amber-400/10"
                        : "bg-blue-400/10"
                    }`}
                  >
                    <Icon className={`text-2xl ${accent}`} />
                  </div>

                  <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${accent}`}>
                    {achievement.recognition}
                  </p>

                  <h3 className="text-xl font-semibold text-slate-100">
                    {achievement.title}
                  </h3>

                  <p className="text-slate-400 text-xs mt-2">
                    {achievement.issuer}
                  </p>

                  <p className="text-slate-400 text-sm leading-relaxed text-justify mt-4 mb-4">
                    {achievement.description}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-800 flex items-center justify-between">
                    <span className={`text-sm font-medium group-hover:underline ${accent}`}>
                      View Credential
                    </span>

                    <FaExternalLinkAlt className={`text-xs ${accent}`} />
                  </div>

                </motion.a>
              );
            })}

          </div>

          {/* Certifications heading */}
          <h3 className="text-xl font-semibold text-slate-100 text-center mt-10 mb-5">
            Professional Certifications
          </h3>

          {/* Certification cards */}
          <div className="grid grid-cols-1 gap-3">

            {certifications.map((certification, index) => (
              <motion.a
                key={certification.id}
                href={certification.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${certification.title} credential`}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 15,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="group flex items-center gap-4 bg-[#111827] border border-slate-800 rounded-xl p-4 hover:border-teal-400/60 hover:bg-teal-400/5 transition-colors"
              >

                <div className="w-10 h-10 shrink-0 rounded-lg bg-teal-400/10 flex items-center justify-center">
                  <FaAward className="text-teal-400 text-xl" />
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="text-sm sm:text-base font-semibold text-slate-100 group-hover:text-teal-400 transition-colors">
                    {certification.title}
                  </h4>

                  <p className="text-xs text-slate-400 mt-1">
                    {certification.issuer}
                  </p>
                </div>

                <FaExternalLinkAlt className="text-teal-400 text-xs shrink-0" />

              </motion.a>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

export default Achievements;
