
import { motion, useReducedMotion } from "framer-motion";
import {
  FaShieldAlt,
  FaDatabase,
  FaCode,
  FaTools,
} from "react-icons/fa";

import skills from "../data/skills";

const icons = {
  1: FaShieldAlt,
  2: FaDatabase,
  3: FaCode,
  4: FaTools,
};

function Technologies() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-08">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My Technical Expertise
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Skills & Technologies
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            A combination of professional software testing
            expertise, technical knowledge and continuous
            learning.
          </p>
        </div>

        {/* Skills categories */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">

          {skills.map((group, index) => {
            const Icon = icons[group.id];

            return (
              <motion.article
                key={group.id}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="bg-[#111827] border border-slate-800 rounded-xl p-4 sm:p-5 hover:border-teal-400/60 transition-colors"
              >

                {/* Category icon */}
                <div className="w-10 h-10 rounded-lg bg-teal-400/10 flex items-center justify-center mb-3">
                  <Icon className="text-teal-400 text-xl" />
                </div>

                {/* Category heading */}
                <h3 className="text-lg font-semibold text-slate-100">
                  {group.category}
                </h3>

                <p className="text-sm text-slate-400 mt-2">
                  {group.level}
                </p>

                <div className="border-t border-slate-800 my-3" />

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md bg-teal-400/5 border border-teal-400/15 text-teal-300 hover:bg-teal-400/10 hover:border-teal-400/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </motion.article>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Technologies;
