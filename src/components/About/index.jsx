import { motion, useReducedMotion } from "framer-motion";

const highlights = [
  { number: "2020", label: "Ano de fundação" },
  { number: "360°", label: "Cuidado para o seu carro" },
  { number: "1", label: "Lugar para cuidar de tudo" },
];

const values = [
  { title: "Confiança", description: "Atendimento transparente, com orientação clara em cada etapa." },
  { title: "Praticidade", description: "Serviços, peças e acessórios reunidos no mesmo centro automotivo." },
  { title: "Qualidade", description: "Experiência e atenção aos detalhes para manter seu carro seguro." },
];

export const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="relative overflow-hidden px-5 py-20 text-white sm:px-10 sm:py-24 lg:px-16"
    >
      <div className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="mb-5 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
              <span className="h-px w-10 bg-blue-600" />
              Sobre nós
            </span>

            <h2 className="max-w-xl text-3xl font-bold leading-tight sm:text-5xl">
              Mais que um Auto Center, um parceiro para a sua jornada.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
              A Erivelton Auto Center nasceu em Jardinópolis para tornar o cuidado com o seu carro mais simples, seguro e completo. Aqui, você encontra atendimento próximo, serviço especializado e a tranquilidade de deixar seu veículo em boas mãos.
            </p>

            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:gap-8">
              {highlights.map((highlight) => (
                <div key={highlight.label}>
                  <strong className="block text-2xl font-bold text-blue-400 sm:text-3xl">{highlight.number}</strong>
                  <span className="mt-1 block text-xs leading-5 text-white/50 sm:text-sm">{highlight.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative rounded-3xl border border-white/10 bg-white/4 p-5 shadow-2xl shadow-black/20 backdrop-blur-sm sm:p-8">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-blue-400">O que nos move</p>
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">Cuidado em cada detalhe</h3>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-2xl text-white">✦</span>
            </div>

            <div className="space-y-3">
              {values.map((value, index) => (
                <div key={value.title} className="group flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 transition-colors duration-300 hover:border-blue-600/40 hover:bg-blue-600/5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600/10 text-sm font-bold text-blue-400">0{index + 1}</span>
                  <div>
                    <h4 className="font-semibold text-white">{value.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-white/55">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-7 border-t border-white/10 pt-5 text-sm text-white/45">📍 Centro de Jardinópolis · Rua 13 de Maio, nº 35</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
