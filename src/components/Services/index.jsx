import { FaWhatsapp } from "react-icons/fa6"
import servicos from "../../data/servicos"
import { motion, useReducedMotion } from "framer-motion"
import { createWhatsAppUrl } from "../../config/contact"

export const Services = () => {
    const reduceMotion = useReducedMotion();
    const message = 'Olá, gostaria de fazer um orçamento de ';

    const handleBudgetClick = (event, serviceName) => {
        event.preventDefault();

        const url = createWhatsAppUrl(`${message}${serviceName}.`);

        if (url) {
            window.location.assign(url);
        }
    };

    return(
        <motion.section
         initial={reduceMotion ? false : { opacity: 0, x: -50 }}
         whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
         transition={{ duration: 0.7, ease: "easeInOut" }}
         viewport={{ once: true }}

        className="flex h-full w-full flex-col items-center justify-center pt-10 sm:pt-12" id="services">
            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">O que fazemos</span>
            <h1 className="mt-3 text-center text-3xl font-bold text-white sm:text-5xl">Nossos
                <span className="text-blue-400"> serviços</span>
                </h1>
            <p className="mt-4 max-w-2xl px-6 text-center leading-7 text-white/55">
                Manutenção preventiva e reparos para você dirigir com tranquilidade todos os dias.
            </p>

                <div className="mt-10 grid h-full w-full max-w-7xl grid-cols-1 justify-center gap-5 px-5 pb-20 sm:mt-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
                    {servicos.map((servico) => (
                        <motion.article
                        key={servico.id}
                        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: reduceMotion ? 0 : servico.id * 0.06, ease: "easeOut" }}
                        viewport={{ once: true, amount: 0.15 }}
                        className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600/50"
                        >
                        <div className="overflow-hidden rounded-xl">
                            <img src={servico.imagemUrl} alt={`Ilustração de ${servico.serviceName}`} 
                            loading="lazy"
                            className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="px-2 pb-2 pt-5">
                            <h2 className="text-xl font-semibold text-white">{servico.serviceName}</h2>
                            <p className="mt-2 min-h-12 text-sm leading-6 text-white/55">{servico.description}</p>

                        <aside className="mt-5 flex items-center justify-center">
                            <a
                            className="flex w-full items-center justify-center gap-2 rounded-lg border border-blue-600/50 bg-blue-600/10 py-2.5 text-sm font-semibold text-blue-300 transition-all duration-300 hover:bg-blue-600 hover:text-white sm:text-base"
                            href={createWhatsAppUrl(`${message}${servico.serviceName}.`) || undefined}
                            onClick={(event) => handleBudgetClick(event, servico.serviceName)}
                            >
                            Fazer orçamento <FaWhatsapp size={20}/> 
                            </a>
                        </aside>
                        </div>
                    </motion.article>
                    ))}
                </div>
        </motion.section>
    )
}
