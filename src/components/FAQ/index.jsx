import { useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const questions = [
  {
    question: "Quais serviços vocês realizam?",
    answer:
      "Realizamos serviços de manutenção e reparos automotivos, como alinhamento, balanceamento, troca de óleo, suspensão, embreagem, câmbio e borracharia. Fale com a nossa equipe para entender o que o seu carro precisa.",
  },
  {
    question: "Preciso agendar antes de levar o carro?",
    answer:
      "O contato antecipado ajuda a organizar o atendimento e entender o serviço necessário. Fale com a equipe pelo WhatsApp para verificar a melhor forma de atendermos você.",
  },
  {
    question: "Como funciona o orçamento?",
    answer:
      "Avaliamos o veículo e explicamos o serviço recomendado antes da execução. Assim, você recebe uma orientação clara para decidir com segurança e tranquilidade.",
  },
  {
    question: "Quanto tempo demora o serviço?",
    answer:
      "O prazo depende do serviço e das condições encontradas no veículo. Depois da avaliação, a equipe informa uma previsão mais precisa para você se programar.",
  },
  {
    question: "Vocês atendem diferentes modelos de carros?",
    answer:
      "Sim. Converse com a equipe sobre o seu modelo e o serviço desejado para receber a orientação adequada para o seu veículo.",
  },
  {
    question: "Posso falar com vocês pelo WhatsApp?",
    answer:
      "Sim. Use o botão abaixo para falar diretamente com a equipe e tirar dúvidas ou solicitar um orçamento.",
  },
];

export const FAQ = () => {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL;

  const openDialog = (question) => {
    setSelectedQuestion(question);
    requestAnimationFrame(() => dialogRef.current?.showModal());
  };

  const closeDialog = () => {
    dialogRef.current?.close();
    setSelectedQuestion(null);
  };

  return (
    <motion.section
      id="faq"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto w-full max-w-7xl px-6 py-20 text-white sm:px-10 lg:px-16"
      aria-labelledby="faq-title"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
          Tire suas dúvidas
        </span>
        <h2 id="faq-title" className="mt-3 text-3xl font-bold sm:text-4xl">
          Perguntas frequentes
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/55">
          Informações importantes para você cuidar do seu carro com mais tranquilidade.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-5xl gap-3 md:grid-cols-2">
        {questions.map((item, index) => (
          <motion.button
            key={item.question}
            type="button"
            onClick={() => openDialog(item)}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.05 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={reduceMotion ? undefined : { y: -2 }}
            className="group flex min-h-20 items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/4 px-5 py-4 text-left transition-colors hover:border-blue-600/50 hover:bg-blue-600/10"
          >
            <span className="font-semibold text-white">{item.question}</span>
            <ChevronRight
              aria-hidden="true"
              size={20}
              className="shrink-0 text-blue-400 transition-transform group-hover:translate-x-1"
            />
          </motion.button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onCancel={closeDialog}
        className="m-auto w-[calc(100%-2rem)] max-w-xl rounded-3xl border border-white/10 bg-zinc-950 p-0 text-white shadow-2xl shadow-black/50 backdrop:bg-black/75"
        aria-labelledby="faq-dialog-title"
      >
        {selectedQuestion && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-6">
              <h3 id="faq-dialog-title" className="text-xl font-bold leading-8 sm:text-2xl">
                {selectedQuestion.question}
              </h3>
              <button
                type="button"
                onClick={closeDialog}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Fechar resposta"
              >
                <X size={21} />
              </button>
            </div>

            <p className="mt-6 leading-7 text-white/65">{selectedQuestion.answer}</p>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
              >
                Falar com a equipe
              </a>
            )}
          </div>
        )}
      </dialog>
    </motion.section>
  );
};
