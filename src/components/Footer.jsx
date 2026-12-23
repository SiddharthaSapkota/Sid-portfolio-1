
import { motion, useReducedMotion } from "framer-motion";
import {
  FaLinkedin,
  FaInstagram,
  FaFacebookSquare,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

function Footer({ onPrivacySettings }) {
  const reduceMotion = useReducedMotion();

  const contactDetails = [
    {
      id: 1,
      title: "Location",
      value: "Auckland, New Zealand",
      icon: FaMapMarkerAlt,
      link: null,
    },
    {
      id: 2,
      title: "Email",
      value: "siddharthasapkota03@gmail.com",
      icon: FaEnvelope,
      link: "mailto:siddharthasapkota03@gmail.com",
    },
    {
      id: 3,
      title: "Phone",
      value: "+64 22 482 7552",
      icon: FaPhoneAlt,
      link: "tel:+64224827552",
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/sidspk/",
    },
    {
      name: "Instagram",
      icon: FaInstagram,
      link: "https://www.instagram.com/siddhartha_sapkota_/",
    },
    {
      name: "Facebook",
      icon: FaFacebookSquare,
      link: "https://www.facebook.com/sidspk69",
    },
  ];

  return (
    <footer id="contact" className="border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Section heading */}
        <div className="text-center mb-8">
          <p className="text-teal-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Let's Connect
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-100">
            Get In Touch
          </h2>

          <div className="w-12 h-1 bg-teal-400 rounded-full mx-auto mt-4" />

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            I'm open to QA, software testing and IT internship
            opportunities in New Zealand. Feel free to reach out
            to discuss opportunities, collaborations or simply connect.
          </p>
        </div>

        {/* Contact cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">

          {contactDetails.map((contact, index) => {
            const Icon = contact.icon;
            const Component = contact.link ? motion.a : motion.div;

            return (
              <Component
                key={contact.id}
                href={contact.link || undefined}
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
                className={`group bg-[#111827] border border-slate-800 rounded-xl p-5 text-center transition-colors hover:border-teal-400/60 ${
                  contact.link ? "hover:bg-teal-400/5" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-lg bg-teal-400/10 flex items-center justify-center mx-auto mb-3">
                  <Icon className="text-teal-400 text-xl" />
                </div>

                <h3 className="text-slate-100 font-semibold mb-2">
                  {contact.title}
                </h3>

                <p className="text-slate-400 text-sm break-words group-hover:text-teal-300 transition-colors">
                  {contact.value}
                </p>
              </Component>
            );
          })}

        </div>

        {/* Social media */}
        <div className="mt-10 text-center">

          <p className="text-slate-400 text-sm mb-4">
            Connect with me on social media
          </p>

          <div className="flex items-center justify-center gap-4">

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="w-11 h-11 flex items-center justify-center bg-[#111827] border border-slate-800 rounded-lg text-teal-400 hover:border-teal-400 hover:bg-teal-400/10 hover:text-teal-300 transition-colors"
                >
                  <Icon className="text-xl" />
                </a>
              );
            })}

          </div>
        </div>

        {/* Signature and copyright */}
        <div className="max-w-5xl mx-auto border-t border-slate-800 mt-10 pt-6 text-center">

          <p className="text-teal-400 text-lg font-medium mb-3">
            अक्षरातित 🙏
          </p>

          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Siddhartha Sapkota.
            All rights reserved.
          </p>

          <button type="button" onClick={onPrivacySettings}
        className="mt-3 text-xs text-slate-400 hover:text-teal-400 transition-colors cursor-pointer">
        Privacy Settings
          </button>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
