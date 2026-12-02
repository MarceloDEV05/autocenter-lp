import { useEffect, useState } from "react";
import logo from "../../assets/image.png";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    }
  }, [])

  return (
    <motion.header
    initial={reduceMotion ? false : { y: -24, opacity: 0 }}
    animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className={`fixed z-50 flex h-16 min-h-16 w-full items-center justify-between px-4 text-white transition-all duration-300 sm:px-6 lg:justify-around
      ${scrolled ? "border-b border-white/10 bg-black/85 shadow-lg backdrop-blur-md" : "bg-transparent"}
    `}>
      <h1>
        <img src={logo} alt="Erivelton Auto Center" className="w-28 sm:w-32" />
      </h1>

      <nav className="hidden lg:block">
        <ul className="hidden items-center gap-8 text-sm font-medium text-white/70 lg:flex">
          <li><a className="transition-colors hover:text-blue-400" href="#inicio">Início</a></li>
          <li><a className="transition-colors hover:text-blue-400" href="#about">Sobre</a></li>
          <li><a className="transition-colors hover:text-blue-400" href="#services">Serviços</a></li>
          <li><a className="transition-colors hover:text-blue-400" href="#faq">FAQ</a></li>
          <li><a className="transition-colors hover:text-blue-400" href="#contacts">Contatos</a></li>
        </ul>
      </nav> 

      <div>
        <a href="#contacts" className="hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:bg-blue-500 hover:shadow-blue-600/40 lg:block">
          Solicitar Orçamento
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          className="rounded-lg p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 top-full w-full border-t border-white/10 bg-black/95 px-4 py-4 shadow-xl backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1 text-sm font-medium text-white/75">
            {[
              ["Início", "#inicio"],
              ["Sobre", "#about"],
              ["Serviços", "#services"],
              ["FAQ", "#faq"],
              ["Contatos", "#contacts"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 transition-colors hover:bg-white/10 hover:text-blue-400"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </motion.header>
  );
};
