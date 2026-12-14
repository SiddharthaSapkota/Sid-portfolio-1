
import { motion, useReducedMotion } from "framer-motion";
import {
  FaLinkedinIn,
  FaEnvelope,
  FaArrowRight,
  FaMapMarkerAlt,
  FaTrophy,
  FaFilePdf,
  FaDownload,
  FaChevronDown,
} from "react-icons/fa";

function Home() {
  const reduceMotion = useReducedMotion();

  const fadeUp = {
    hidden: {
      opacity: 1,
      y: reduceMotion ? 0 : 8,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.25,
      },
    },
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren:0,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-20 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-12 lg:gap-20 items-center">

          {/* Introduction */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-teal-400/20 bg-teal-400/5 text-teal-300 text-xs sm:text-sm font-medium mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-teal-400" />
              Open to Work & Internship Opportunities
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-slate-400 text-lg mb-3"
            >
              Kia ora, I am
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight"
            >
              Siddhartha
              <br />
              <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
                Sapkota.
              </span>
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="mt-6 text-xl sm:text-2xl font-medium text-slate-200 leading-relaxed"
            >
              Software QA Engineer
              <span className="text-teal-400"> | </span>
              National Test Cup Champion
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-slate-400 text-base sm:text-lg leading-relaxed"
            >
              A quality-focused software professional with
              over two years of professional experience in software
              testing, test automation and quality assurance.
              Currently pursuing a Master of Information
              Technology in New Zealand.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex items-center gap-2 text-slate-400 mt-5 text-sm"
            >
              <FaMapMarkerAlt className="text-teal-400" />
              Auckland, New Zealand
            </motion.div>

            {/* Action buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-3 bg-teal-400 text-slate-950 font-semibold px-6 py-3.5 rounded-lg hover:bg-teal-300 transition-colors"
              >
                Explore My Work
                <FaArrowRight size={14} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 border border-slate-600 px-6 py-3.5 rounded-lg text-slate-200 hover:border-teal-400 hover:text-teal-400 transition-colors"
              >
                Get In Touch
              </a>
            </motion.div>

            {/* CV Downloads */}
            <motion.div variants={fadeUp} className="mt-6">
              <details className="group max-w-xs">
                <summary
                  className="inline-flex items-center gap-3 border border-slate-600 px-6 py-3.5 rounded-lg text-slate-200 hover:border-teal-400 hover:text-teal-400 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden"
                >
                  <FaFilePdf className="text-teal-400" />
                  Download CV

                  <FaChevronDown className="text-xs transition-transform group-open:rotate-180" />
                </summary>

                <div className="mt-3 p-2 rounded-xl bg-[#111827] border border-slate-700 shadow-lg flex flex-col gap-2">
                  <a
                    href="/cv/Siddhartha_Sapkota_QA_Internship_CV.pdf"
                    download
                    className="flex items-center justify-between gap-4 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-teal-400/5 hover:text-teal-400 transition-colors"
                  >
                    Software QA CV
                    <FaDownload className="text-xs" />
                  </a>

                  <a
                    href="/cv/Siddhartha_Sapkota_IT_Support_Internship_CV.pdf"
                    download
                    className="flex items-center justify-between gap-4 rounded-lg px-4 py-3 text-sm text-slate-300 hover:bg-teal-400/5 hover:text-teal-400 transition-colors"
                  >
                    IT Support CV
                    <FaDownload className="text-xs" />
                  </a>
                </div>
              </details>
            </motion.div>

            {/* Social links */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-4 mt-8"
            >
              <a
                href="https://www.linkedin.com/in/sidspk/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-teal-400 hover:border-teal-400 transition-colors"
              >
                <FaLinkedinIn size={19} />
              </a>

              <a
                href="mailto:siddharthasapkota03@gmail.com"
                aria-label="Send email"
                className="w-11 h-11 flex items-center justify-center rounded-lg border border-slate-700 text-slate-400 hover:text-teal-400 hover:border-teal-400 transition-colors"
              >
                <FaEnvelope size={19} />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile photograph */}
          <motion.div
            initial={{
              opacity: 1,
              scale: reduceMotion ? 1 : 0.98,
            }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="relative max-w-sm w-full mx-auto"
          >
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-teal-400/20 to-blue-500/20 blur-2xl" />

            <div className="relative p-2 rounded-3xl border border-teal-400/30 bg-slate-900/60">
              <img
                src="/profile-optimized.webp"
                alt="Portrait of Siddhartha Sapkota"
                width="800"
                height="1067"
                className="w-full aspect-[4/5] object-cover object-center rounded-2xl"
                fetchPriority="high"
                loading="eager"
              />
            </div>
                <a
                  href="https://wallet.examunit.com/credentials/qagAdK31JY"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Nepal Test Cup 2026 winner certificate"
                  className="relative sm:absolute sm:-bottom-6 sm:-left-8 mt-4 sm:mt-0 inline-flex w-max items-center gap-3 px-5 py-4 rounded-xl bg-[#111827] border border-slate-600 text-slate-200 hover:border-teal-400 hover:text-teal-400 transition-colors cursor-pointer"
                >
                  <FaTrophy className="text-amber-400 text-2xl shrink-0" />

                  <div className="whitespace-nowrap">
                    <p className="text-xs text-slate-400">
                      National Champion
                    </p>
                    <p className="text-sm font-semibold">
                      Nepal Test Cup 2026
                    </p>
                  </div>
                </a>
          </motion.div>
        </div>

        {/* Career highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 pt-8 border-t border-slate-800">
          {[
            {
              value: "2+",
              label: "Years of QA Experience",
            },
            {
              value: "1ˢᵗ",
              label: "Nepal Test Cup 2026",
            },
            {
              value: "Global",
              label: "World Best Tester Finalist",
            },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-bold text-teal-400">
                {value}
              </p>
              <p className="text-sm text-slate-400 mt-2">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;
