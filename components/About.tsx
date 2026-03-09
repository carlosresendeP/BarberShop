"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function About() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      className="relative w-full h-full py-20 lg:py-32 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col items-start justify-center bg-bg-light dark:bg-bg-dark transition-colors duration-300"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full h-full"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center space-x-3 mb-8 group"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-bold tracking-widest uppercase text-primary">
            Experiência
          </span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <motion.div variants={itemVariants} className="lg:col-span-5">
            <h2 className="font-display text-5xl lg:text-7xl font-bold leading-[1.1] text-secondary dark:text-gray-50">
              7 Anos de <br />
              <span className="italic font-normal text-gray-500 dark:text-gray-400">
                Excelência em Salão
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 flex flex-col justify-between h-full pt-4 lg:pt-2"
          >
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-10 max-w-2xl font-sans">
              Com mais de sete anos na indústria de cuidados masculinos, a
              Barber Shop é um nome de confiança para homens que valorizam
              detalhes, qualidade e consistência. Dos cortes atemporais aos
              estilos contemporâneos, redefinimos a experiência de ir ao
              barbeiro a cada visita.
            </p>
            <div>
              <Button className="group bg-primary hover:bg-primary/90 hover:scale-105 active:scale-95 text-white px-8 py-7 uppercase text-xs font-bold tracking-widest transition-all duration-300 flex items-center gap-3 rounded-none shadow-lg hover:shadow-brand-primary/40 inline-flex">
                Ver Todos os Serviços
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-1 w-full h-[600px]"
        >
          {/* Card 1 */}
          <motion.div
            variants={itemVariants}
            className="relative group overflow-hidden h-80 md:h-full rounded-sm"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuApcruhxrlD2Z735Vt4CMzXGBjsg8VtMAh23QpqRvgyWvH0EgxRQp5Vn-CD-G2IXLl3iL1y4VywPaqRAyYNVAw__rAG_89oCmL6stFrNond7kh31xhX77NbYNUMVuoR9sUdA31ZpefQehyCLzeXMOxIeSiIQwFJicI9fOSl5siMK69dRRGekHwXwxKARh0ElwIkwlQ3uoJhvNY1cRDM6YmLiAfD9PZYNUQ3RCfFEiyiptxvdATAqA4_FbVjoMc1XK_R4Y81DkkqD68"
              alt="Corte Clássico"
              fill
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
              <span className="text-xs font-semibold text-tertiary uppercase tracking-wider mb-3">
                Corte Clássico
              </span>
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                R$ 40,00
              </h3>
              <p className="text-tertiary font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-2">
                Um corte de cabelo masculino atemporal, feito com precisão e
                acabamento impecável.
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            variants={itemVariants}
            className="relative group overflow-hidden h-80 md:h-full rounded-sm"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_XU4zdf4LSFaOerAh_QkdgQK6ercolwuoiJjAUseByEzKg_0sEzv7ppQviqS1J2WriyJuQhu3Y4tigym7ptwjhEFJN5TnUNyXDa1gvS7FCW5dZxtCta6a8LllyJbLuE7--_tXvF7C3FlSz31nVpM8sTNiJ8SkJhdQCNqEdElcl-d_lSqzm8HnL6PJ1ECg0wXlr-sHIS0XJHCYGSbYGTU0e5h5UuZne7_ARTeEbgh3VDbOrcgyp8XvB6WXOMrdR4W3kv6D3D0I9h4"
              alt="Barba Real"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
              <span className="text-xs font-bold text-tertiary uppercase tracking-wider mb-3">
                Barba Real
              </span>
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                R$ 70,00
              </h3>
              <p className="text-tertiary font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-2">
                Barbear luxuoso com toalha quente — suave e rejuvenescedor.
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            variants={itemVariants}
            className="relative group overflow-hidden h-80 md:h-full rounded-sm"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBALezYtYAm9x6pyYAwj9MsmSiFmlc5uuxWyguaJ25bZbATCTsN5-UxXa9KVR-noP9ns-w--ygqTGt29BzWb8yazIMwoV3M1xPWHvOotlWYyHGQJcH74Oxn73iOba63ONUC_Zc87fUrs27MdjQboOTYXDSsvdREnvbBX-VX3NpknjaJ8av0ueCIedgoVks_SBfRycC4PkQEPC_putCxT9bULcdLekw9TFxBojs9_8726gNUyLs1cdIL1Dja5k9xpvIfBVnTq2dYvbM"
              alt="Design de Barba"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 flex flex-col justify-end">
              <span className="text-xs font-bold text-tertiary uppercase tracking-wider mb-3">
                Design de Barba
              </span>
              <h3 className="text-3xl font-display font-bold text-white mb-3">
                R$ 40,00
              </h3>
              <p className="text-tertiary font-bold text-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 line-clamp-2">
                Defina sua barba com apara especializada e modelagem para um
                visual afiado.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center w-full mt-14 gap-4"
        >
          <button className="w-12 h-12 flex items-center justify-center rounded-sm bg-secondary dark:bg-zinc-800 text-white hover:bg-primary dark:hover:bg-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-md">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 flex items-center justify-center rounded-sm bg-secondary dark:bg-zinc-800 text-white hover:bg-primary dark:hover:bg-primary hover:scale-110 active:scale-95 transition-all duration-300 shadow-md">
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
