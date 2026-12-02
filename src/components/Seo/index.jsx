const siteUrl = "https://eriveltonautocenter.com.br/";
const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL;

export const Seo = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${siteUrl}#business`,
    name: "Erivelton Auto Center",
    url: siteUrl,
    image: `${siteUrl}logoVetoGoogle.png`,
    logo: `${siteUrl}logoVetoGoogle.png`,
    description: "Erivelton Auto Center em Jardinópolis, especializado em manutenção, reparos, peças e acessórios para carros.",
    knowsAbout: [
      "Alinhamento",
      "Balanceamento",
      "Troca de óleo",
      "Suspensão automotiva",
      "Embreagem e câmbio",
      "Borracharia",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rua 13 de Maio, 35",
      addressLocality: "Jardinópolis",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    areaServed: "Jardinópolis",
    ...(instagramUrl ? { sameAs: [instagramUrl] } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};
