import carImg from "../../assets/carimage.png";
import { motion, useReducedMotion } from "framer-motion";

export const Interface = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="inicio"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={reduceMotion ? undefined : { opacity: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
    >
      <div
        style={{ backgroundImage: `url(${carImg})` }}
        role="img"
        aria-label="Carro em destaque no Erivelton Auto Center"
        className="relative flex min-h-screen w-full bg-cover bg-center"
      >
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 px-5 py-24 text-white sm:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex w-full max-w-4xl flex-col text-center"
          >
            <h1 
             className="mx-auto max-w-3xl text-3xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Confiança, Compromisso e Qualidade
            </h1>

            <p  
             className="mt-4 text-base text-white/75 sm:text-xl lg:text-2xl">Auto Center em Jardinópolis para cuidar do seu carro.
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-white/60 sm:text-base">
              Alinhamento, balanceamento, troca de óleo, suspensão, embreagem, câmbio e borracharia em um só lugar.
            </p>

            <div className="flex items-center justify-center gap-5 pt-8">
            <a href="#contacts" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-600/40 sm:px-6 sm:text-base">Fazer um orçamento</a>
            </div>
          </motion.div>
          </div>

          <div
            className="pointer-events-none absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/80 animate-bounce sm:bottom-8 sm:text-sm sm:tracking-[0.3em]"
          >
            <span>Explorar ↓</span>
          </div>

          
        </div>
     
    </motion.section>
  );
};
