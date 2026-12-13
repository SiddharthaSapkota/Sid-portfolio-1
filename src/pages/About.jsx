
import { motion, useReducedMotion } from "framer-motion";
import {
  FaShieldAlt,
  FaBug,
  FaGraduationCap,
  FaTrophy,
} from "react-icons/fa";

const highlights = [
  {
    icon: FaShieldAlt,
    title: "Quality Assurance",
    description: "Ensuring software quality and reliability.",
  },
  {
    icon: FaBug,
    title: "Exploratory Testing",
    description: "Uncovering defects beyond expected scenarios.",
  },
  {
    icon: FaGraduationCap,
    title: "Continuous Learning",
    description: "Master of Information Technology.",
  },
  {
    icon: FaTrophy,
    title: "National Champion",
    description: "NSTQB Test Cup Nepal 2026.",
  },
];

function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-14">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Get to know me
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            About Me
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />
        </div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="max-w-5xl mx-auto space-y-5 text-slate-400 text-base md:text-lg leading-relaxed text-justify"
        >
          <p>
            I am a Software QA Engineer with over two years
            of professional experience in software quality
            assurance, functional testing, regression testing,
            exploratory testing and API testing.
          </p>

          <p>
            Throughout my career at{" "}
            <a
              href="https://bidhee.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 font-medium hover:text-teal-300 hover:underline transition-colors"
            >
              Bidhee
            </a>
            ,{" "}
            <a
              href="https://inspiringlab.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 font-medium hover:text-teal-300 hover:underline transition-colors"
            >
              Inspiring Lab
            </a>
            {" "}and{" "}
            <a
              href="https://nexsewa.com.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 font-medium hover:text-teal-300 hover:underline transition-colors"
            >
              Nex Tech Corp
            </a>
            , I have contributed to a diverse range of software
            products, including enterprise applications, AI-powered
            platforms and business management systems. I have also
            gained hands-on exposure to test automation using Playwright.
          </p>


          <p>
            Currently based in Auckland, New Zealand, I am
            pursuing a Master of Information Technology at
            Auckland Institute of Studies, expanding my
            knowledge of software engineering, cloud computing
            and emerging technologies.
          </p>

          <p>
            As the winner of Nepal's inaugural national Test
            Cup in 2026 and a World Best Tester Global Finalist,
            I bring analytical thinking, curiosity, attention
            to detail and a genuine passion for delivering
            reliable software.
          </p>
        </motion.div>

        {/* Highlight cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 20,
                }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: reduceMotion ? 0 : 0.4,
                  delay: reduceMotion ? 0 : index * 0.1,
                }}
                className="bg-[#111827] border border-slate-800 rounded-xl p-6 hover:border-teal-400/60 transition-colors"
              >
                <Icon className="text-teal-400 text-3xl mb-5" />

                <h3 className="text-lg font-semibold text-slate-100 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
