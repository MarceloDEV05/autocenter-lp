import { motion, useReducedMotion } from "framer-motion";

const carBrands = [
  { name: "Chevrolet", logo: "https://cdn.simpleicons.org/chevrolet/ffffff" },
  { name: "Fiat", logo: "https://cdn.simpleicons.org/fiat/ffffff" },
  { name: "Ford", logo: "https://cdn.simpleicons.org/ford/ffffff" },
  { name: "Honda", logo: "https://cdn.simpleicons.org/honda/ffffff" },
  { name: "Hyundai", logo: "https://cdn.simpleicons.org/hyundai/ffffff" },
  { name: "Jeep", logo: "https://cdn.simpleicons.org/jeep/ffffff" },
  { name: "Renault", logo: "https://cdn.simpleicons.org/renault/ffffff" },
  { name: "Toyota", logo: "https://cdn.simpleicons.org/toyota/ffffff" },
  { name: "Volkswagen", logo: "https://cdn.simpleicons.org/volkswagen/ffffff" },
];

export const CarBrandsCarousel = () => {
  const reduceMotion = useReducedMotion();
  const brands = [...carBrands, ...carBrands];

  return (
    <motion.section
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="w-full overflow-hidden py-8"
      aria-label="Marcas de carros"
    >
      <div className="relative w-full overflow-hidden" role="presentation">
        <div
          className={`flex w-max items-center gap-12 px-6 sm:gap-16 sm:px-10 ${
            reduceMotion ? "" : "footer-brands-track"
          }`}
        >
          {brands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              aria-hidden={index >= carBrands.length}
              className="flex h-10 w-24 shrink-0 items-center justify-center opacity-60 transition-opacity hover:opacity-100 sm:w-28"
            >
              <img
                src={brand.logo}
                alt={`${brand.name} logo`}
                loading="lazy"
                className="max-h-9 max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
