import { FaWhatsapp, FaInstagram, FaEnvelope } from "react-icons/fa6";
import { motion, useReducedMotion } from "framer-motion";
import { contactEmail, instagramUrl, whatsappUrl } from "../../config/contact";

export const Contacts = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="mx-auto w-full max-w-4xl px-6 py-20 text-center"
      id="contacts"
    >
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
        Fale com a gente
      </span>
      <h2 className="mt-3 text-3xl font-bold text-white">
        Nossos<span className="text-blue-400"> contatos</span>
      </h2>
      <p className="mx-auto mt-4 max-w-md text-white/55">
        Escolha o seu canal preferido e fale com a nossa equipe.
      </p>

      <div className="mx-auto mt-8 grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="group flex h-24 w-full rounded-2xl border border-white/10 bg-white/4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/50 hover:bg-blue-600/10">
          <a
            className="flex h-full w-full items-center justify-center text-blue-400"
            href={whatsappUrl || "#contacts"}
            target={whatsappUrl ? "_blank" : undefined}
            rel={whatsappUrl ? "noreferrer" : undefined}
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={36} />
          </a>
        </div>

        <div className="group flex h-24 w-full rounded-2xl border border-white/10 bg-white/4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/50 hover:bg-blue-600/10">
          <a
            className="flex h-full w-full items-center justify-center text-blue-400"
            href={instagramUrl || "#contacts"}
            target={instagramUrl ? "_blank" : undefined}
            rel={instagramUrl ? "noreferrer" : undefined}
            aria-label="Instagram"
          >
            <FaInstagram size={40} />
          </a>
        </div>

        <div className="group flex h-24 w-full rounded-2xl border border-white/10 bg-white/4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/50 hover:bg-blue-600/10">
          <a
            className="flex h-full w-full items-center justify-center text-blue-400"
            href={contactEmail ? `mailto:${contactEmail}` : "#contacts"}
            aria-label="E-mail"
          >
            <FaEnvelope size={34} />
          </a>
        </div>
      </div>
    </motion.section>
  );
};