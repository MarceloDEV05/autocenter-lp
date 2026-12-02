import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export const CallToAction = () => {
  const reduceMotion = useReducedMotion();
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL;

  if (!whatsappUrl) return null;

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.25 }}
      className="mx-6 mb-4 overflow-hidden rounded-3xl border border-blue-600/25 bg-blue-600/10 px-6 py-12 text-center sm:mx-10 sm:px-10 lg:mx-auto lg:max-w-7xl lg:px-16"
    >
      <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
        Fale com a gente
      </span>

      <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold text-white sm:text-4xl">
        Manutenção preventiva e reparos para você dirigir com tranquilidade.
      </h2>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Fazer um orçamento pelo WhatsApp"
        whileHover={reduceMotion ? undefined : { y: -3 }}
        whileTap={reduceMotion ? undefined : { scale: 0.98 }}
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 hover:shadow-blue-600/40"
      >
        Fazer um orçamento
        <MessageCircle size={20} strokeWidth={2.4} />
      </motion.a>
    </motion.section>
  );
};
