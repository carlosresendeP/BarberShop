"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Features() {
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
      id="features"
      className="py-24 px-4 md:px-8 lg:px-12 max-w-7xl mx-auto bg-bg-light dark:bg-bg-dark transition-colors duration-300"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {/* Item 1: Image 1 */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden group h-80 lg:h-96 rounded-sm"
        >
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd8mcJgLdB80-RR1FjRYg0Hq4vX4u0rU4XBoHTxKG7Ftjgv86Ix3qZSZjX-Aan9x25sw46BgUn9eMapSfzL0d-EnFUouhp9b6bpfFwXnhgEIP8FZZ_z3Lt48HpKGipJC8n-d0iDb4M6DdH0cMTU5eQ2WK1-h3E9bmtb6vSwUyt7Be_G_sIgt_6MG24uRuLThkJxgFIGdlE3mBXJQ-OYDUAv1LAWsT9kKHoMuUPb8GynGx3fB6uWyoFrOhn0nAIyEByxzcfv6OnYCc"
            alt="Barbeiro ajeitando a capa no cliente"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
        </motion.div>

        {/* Item 2: Text Card 1 */}
        <motion.div
          variants={itemVariants}
          className="relative bg-white dark:bg-zinc-800 p-10 flex flex-col justify-center items-start border border-stone-100 dark:border-zinc-700 shadow-sm hover:shadow-xl transition-shadow duration-500 h-80 lg:h-96 rounded-sm group overflow-hidden"
        >
          <svg
            className="absolute top-6 left-6 w-16 h-16 text-brand-primary opacity-20 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 100 100"
          >
            <path d="M10,50 Q30,10 50,50 T90,50"></path>
          </svg>
          <div className="mb-4 relative z-10 w-full">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-3 block">
              7 Anos
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary dark:text-gray-50 leading-tight mb-4 group-hover:text-brand-primary transition-colors duration-300">
              Excelência <br /> em Salão
            </h2>
          </div>
          <p className="font-sans text-gray-600 dark:text-gray-300 text-sm leading-relaxed max-w-xs relative z-10">
            Redefinimos o cuidado masculino. Nossa equipe oferece uma
            experiência excepcional feita sob medida para você.
          </p>
        </motion.div>

        {/* Item 3: Image 2 */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden group h-80 lg:h-96 rounded-sm"
        >
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPk8iT9Ri28OaRoR49u1VxWVbBthLlZsnVo8LO3o3_s6iGPrrMYuthAOmQpLFCRUGpARuze4r0KQ0AdNeBpvNloKOwTgznFWtWim1a6s1F3yH7xwPU57x9r2gDR96hkdoyW5krENIRtdTpWBQQ1YuMRiBpeu2yDwJRXcqZAN16k0Z7ZE1cwCLNjVHrdtl0szbvPSzu6K_hgZym8jY3RWm5SvVPtp9xIzposmGrJFsiM2hzXgDcemCGttvpy-_b6y-o4Qq_7xQEgps"
            alt="Serviço de aparo de barba"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
        </motion.div>

        {/* Item 4: Text Card 2 */}
        <motion.div
          variants={itemVariants}
          className="relative bg-bg-light dark:bg-zinc-900 p-10 flex flex-col justify-center items-start border border-transparent dark:border-zinc-800 shadow-sm hover:border-brand-primary/20 hover:shadow-xl transition-all duration-500 h-80 lg:h-96 rounded-sm group overflow-hidden"
        >
          <div className="mb-4 relative z-10 w-full">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-3 block">
              Atendimento Cuidadoso
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary dark:text-gray-50 leading-tight mb-4 group-hover:text-brand-primary transition-colors duration-300">
              Melhor <br /> Serviço
            </h2>
          </div>
          <p className="font-sans text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-xs relative z-10">
            O melhor serviço entre todos os salões da cidade, satisfação
            garantida.
          </p>
          <svg
            className="absolute bottom-8 right-8 w-24 h-12 text-brand-primary opacity-40 group-hover:opacity-60 transition-opacity duration-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 100 50"
          >
            <path d="M10,40 C30,40 30,10 50,10 C70,10 70,40 90,40"></path>
            <circle cx="90" cy="40" fill="currentColor" r="2"></circle>
          </svg>
        </motion.div>

        {/* Item 5: Image 3 */}
        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden group h-80 lg:h-96 rounded-sm"
        >
          <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
            <div className="w-48 h-48 border border-white/40 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
          </div>
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfcG8SzYrZ-tNToyJ8OwMoL2gaIptYAEwJxkczlWtm2oJwjnspqEw8fqLb8ACsXgSuu0KSlYu7rrJ1s_bbOprHjHbdC6nVlw5SBdXTrGr0bDz9eSOs8SepESjtMXRR9wnjDk_oYIi5G76y37wLDN1HNE923GMnVhCXF1m_ou3j8aNcKr80NZgOEiRFjFoVeKnffDLOGM8l63-rjCe5DTDP6HkAHMroJgnP_SOvsbLMYsUoVlryl72lLWh5wdQ5uF38GhqcNreg0oU"
            alt="Serviço de barbear de perto"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
        </motion.div>

        {/* Item 6: Text Card 3 */}
        <motion.div
          variants={itemVariants}
          className="relative bg-bg-light dark:bg-zinc-900 p-10 flex flex-col justify-center items-start border border-transparent dark:border-zinc-800 shadow-sm hover:border-brand-primary/20 hover:shadow-xl transition-all duration-500 h-80 lg:h-96 rounded-sm group overflow-hidden"
        >
          <svg
            className="absolute top-8 right-8 w-16 h-16 text-brand-primary opacity-40 transform rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 50 50"
          >
            <path d="M10,40 Q25,5 40,40"></path>
            <path d="M10,40 Q25,25 5,20"></path>
          </svg>
          <div className="mb-4 relative z-10 w-full">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-3 block">
              Mais de 10.000
            </span>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-brand-secondary dark:text-gray-50 leading-tight mb-4 group-hover:text-brand-primary transition-colors duration-300">
              Clientes <br /> Satisfeitos
            </h2>
          </div>
          <p className="font-sans text-gray-600 dark:text-gray-400 text-sm leading-relaxed max-w-xs relative z-10">
            O melhor serviço da cidade. Junte-se à nossa comunidade.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
