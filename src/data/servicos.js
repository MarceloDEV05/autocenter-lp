import suspensionImage from "../assets/suspensao.png";
import tireImage from "../assets/borracharia.png";
import carImage from "../assets/carimage.png";

 const servicos = [
    {
        id:1,
        serviceName: 'Alinhamento',
        description: 'Mais estabilidade, segurança e desgaste uniforme dos pneus.',
        imagemUrl: carImage
    },
    {
        id:2,
        serviceName: 'Balanceamento',
        description: 'Reduza vibrações e dirija com mais conforto em qualquer trajeto.',
        imagemUrl: carImage
    },
    {
        id:3,
        serviceName: 'Troca de Óleo',
        description: 'A manutenção essencial para preservar o motor do seu veículo.',
        imagemUrl: carImage
    },
    {
        id:4,
        serviceName: 'Embreagem / Câmbio',
        description: 'Diagnóstico e reparo para trocas de marcha mais precisas.',
        imagemUrl: carImage
    },
    
    {
        id:5,
        serviceName: 'Suspensão em Geral',
        description: 'Revisão dos componentes que garantem controle e segurança.',
        imagemUrl: suspensionImage
    },
    
    {
        id:6,
        serviceName: 'Serviços de borracharia',
        description: 'Conserto, calibragem e cuidados para seus pneus rodarem melhor.',
        imagemUrl: tireImage
    },
    
 ]

 export default servicos
