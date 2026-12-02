import { useRef } from "react"
import emailjs from '@emailjs/browser'
import { toast } from "react-toastify"
import { motion, useReducedMotion } from "framer-motion"

export const Form = () => {
    const reduceMotion = useReducedMotion();
  
    const contactUs = useRef()
    
    const sendEmail = async(e) => {
    e.preventDefault()

    const emailJsConfig = {
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }

   const nome = contactUs.current.nome.value.trim()
   const whatsapp = contactUs.current.whatsapp.value.trim()
   const message = contactUs.current.message.value.trim()

    if(!nome || !whatsapp || !message){
        toast.error('Preencha todos os campos!')
        return;
    }

    if(Object.values(emailJsConfig).some((value) => !value)){
        toast.error('Configuração de contato indisponível no momento.')
        return;
    }

        try{
        await emailjs.sendForm(
          emailJsConfig.serviceId,
          emailJsConfig.templateId,
          contactUs.current,
          { publicKey: emailJsConfig.publicKey }
        )
        toast.success('Formulário enviado com sucesso')
        contactUs.current.reset()
        }
        catch(error){
            toast.error('Erro ao enviar Formulário')
        }
    }

 
    return(
        <motion.form
        ref={contactUs}
        onSubmit={sendEmail}
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/4 px-6 py-8 shadow-2xl shadow-black/20 sm:px-10"
        >

            <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">Orçamento</span>
            <h2 id="contact-form-title" className="mb-2 mt-3 text-3xl font-bold text-white">Fale conosco</h2>
            <p className="mb-8 text-center text-sm text-white/50">Conte o que o seu carro precisa e retornaremos em breve.</p>

         <div className="flex w-full max-w-xl flex-col items-center justify-center gap-4">
            <input type="text"
            name="nome"
            placeholder="Digite seu nome..."
            className="w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 placeholder:text-white/35"
            />

            <input type="tel"
            name="whatsapp"
            placeholder="(DDD)xxxxx-xxxx"
            autoComplete="tel"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength="11"
            onChange={(event) => {
              event.target.value = event.target.value.replace(/\D/g, "");
            }}
            className="w-full rounded-xl border border-white/10 bg-black/30 p-3 text-white outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 placeholder:text-white/35"
            />

            <textarea name="message" id=""
            className="min-h-36 w-full resize-none rounded-xl border border-white/10 bg-black/30 p-3 text-white outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 placeholder:text-white/35"
            placeholder="Como podemos te ajudar?"
            ></textarea>

         <button type="submit" className="w-full rounded-xl bg-blue-600 p-3 font-bold text-white transition hover:bg-blue-500 cursor-pointer">
           Enviar mensagem
            
         </button>
           
         </div>
        </motion.form>
    )
}
