import { useEffect, useState } from "react";
import logo from "../../assets/image.png";
import { Menu } from "lucide-react";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);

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
    <header 
    className={`h-17 items-center flex px-3 justify-around w-full fixed z-50 text-white
      ${scrolled ? "bg-black" : "bg-transparent"}
    `}>
      <h1>
        <img src={logo} alt="" className="w-35" />
      </h1>

      <nav>
        <ul className="hidden gap-3 lg:flex">
          <li>Inicio</li>
          <li>Sobre</li>
          <li>Serviços</li>
          <li>Contatos</li>
        </ul>
      </nav> 

      <div className="">
        <button className="bg-blue-700 p-2 rounded-md text-white font-semibold hidden lg:block">
          Solicitar Orçamento
        </button>

        <button className="lg:hidden block">
          <Menu />
        </button>
      </div>
    </header>
  );
};
