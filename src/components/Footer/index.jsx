import { motion, useReducedMotion } from "framer-motion";

export const Footer = () => {
    const reduceMotion = useReducedMotion();

    return(
        <motion.footer
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={reduceMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-20 flex w-full items-center justify-center border-t border-white/10 bg-black/40 px-6 py-8"
        >
           <div className="flex flex-col items-center text-center sm:flex-row sm:gap-6">
                <p className="text-sm text-white/40">&copy; 2025 Erivelton Auto Center</p>
                <p className="text-sm text-white/40">&copy; Desenvolvido por Marcelo Cardoso</p>
           </div>
        </motion.footer>
    )
}
