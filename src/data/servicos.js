import suspensionImage from "../assets/suspensao.png";
import tireImage from "../assets/borracharia.png";

 const servicos = [
    {
        id:1,
        serviceName: 'Alinhamento',
        description: 'Mais estabilidade, segurança e desgaste uniforme dos pneus.',
        imagemUrl: 'https://cdn.appdealersites.com.br/bamaq/alinhamento-e-balanceamento-bamaq-mercedes.jpg'
    },
    {
        id:2,
        serviceName: 'Balanceamento',
        description: 'Reduza vibrações e dirija com mais conforto em qualquer trajeto.',
        imagemUrl: 'https://cardosopneus.com/wp-content/uploads/2016/01/balanceamento-2.jpg'
    },
    {
        id:3,
        serviceName: 'Troca de Óleo',
        description: 'A manutenção essencial para preservar o motor do seu veículo.',
        imagemUrl: 'https://atrialub.com.br/wp-content/uploads/2018/11/catalogo_fundo_lust.jpg'
    },
    {
        id:4,
        serviceName: 'Embreagem / Câmbio',
        description: 'Diagnóstico e reparo para trocas de marcha mais precisas.',
        imagemUrl: 'https://www.mecanicaexclusive.com.br/site/wp-content/uploads/2019/10/cc.jpg'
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
