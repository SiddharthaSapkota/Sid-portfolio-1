
import { motion, useReducedMotion } from "framer-motion";
import { FaExternalLinkAlt, FaBriefcase } from "react-icons/fa";
import projects from "../data/projects";

function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-8">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            My Professional Work
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Featured Projects
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            A selection of commercial software projects
            I have contributed to as a Software QA Engineer
            across different industries.
          </p>
        </div>

        {/* Project cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">

          {projects.map((project, index) => (
            <motion.article
              key={project.id}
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
                delay: reduceMotion ? 0 : (index % 2) * 0.1,
              }}
              className="group bg-[#111827] border border-slate-800 rounded-xl overflow-hidden hover:border-teal-400/60 transition-colors flex flex-col"
            >

              {/* Project image */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} website`}
                className="block overflow-hidden border-b border-slate-800"
              >
                <img
                  src={project.image}
                  alt={`${project.title} website`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 sm:h-44 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </a>

              {/* Project information */}
              <div className="p-5 flex flex-col flex-1">

                <p className="text-teal-400 text-xs font-medium mb-2">
                  {project.category}
                </p>

                <h3 className="text-xl font-semibold text-slate-100">
                  {project.title}
                </h3>

                <div className="flex items-center gap-2 text-slate-400 text-xs mt-2">
                  <FaBriefcase />
                  <span>{project.company}</span>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed text-justify mt-4 mb-4">
                  {project.description}
                </p>

                {/* Testing skills */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-xs rounded-md bg-teal-400/5 border border-teal-400/15 text-teal-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Website link */}
                <div className="mt-auto pt-4 border-t border-slate-800">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-400 hover:text-teal-300 hover:underline transition-colors"
                  >
                    Visit Website
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                </div>

              </div>
            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;
