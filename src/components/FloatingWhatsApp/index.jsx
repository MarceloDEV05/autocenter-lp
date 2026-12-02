import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export const FloatingWhatsApp = () => {
  const reduceMotion = useReducedMotion();
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL;

  if (!whatsappUrl) return null;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Erivelton Auto Center pelo WhatsApp"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.8, y: 16 }}
      animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={reduceMotion ? undefined : { scale: 1.06 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-600/30 transition-colors hover:bg-blue-500 sm:bottom-8 sm:right-8"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 rounded-full bg-blue-600/30 ${
          reduceMotion ? "" : "animate-ping"
        }`}
      />
      <MessageCircle size={27} strokeWidth={2.4} />
    </motion.a>
  );
};
