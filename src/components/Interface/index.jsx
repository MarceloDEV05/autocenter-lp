import carImg from "../../assets/carimage.png";

export const Interface = () => {
  return (
    <section>
      <div
        style={{ backgroundImage: `url(${carImg})` }}
        className="flex w-full min-h-screen bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/80 text-white items-center flex flex-col  justify-center">
          <div className="flex flex-col text-center">
            <h1 
             className="text-4xl font-bold">
              Confiança, Compromisso e Qualidade
            </h1>

            <p  
             className="text-2xl">Para seu carro, você só encontra aqui!
            </p>

            <div className="flex items-center justify-center gap-5 pt-5">
            <button className="p-2 bg-blue-600 rounded-md animate-pulse">Fazer um Orçamento</button>
            
          </div>
          </div>

          <div
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-sm uppercase tracking-[0.3em] text-white/80 animate-bounce"
          >
            <span>Explorar ↓</span>
          </div>

          
        </div>
        
      </div>
     
    </section>
  );
};
