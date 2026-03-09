"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="py-16 px-4 md:px-8 lg:px-16 bg-background text-foreground transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative">
        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 lg:mb-0"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              As Melhores <br />
              <span className="italic text-primary">Avaliações</span>
            </h2>
            <p className="text-muted-foreground font-sans text-base md:text-lg leading-relaxed max-w-sm mb-12">
              Nossos clientes confiam em nós para um visual impecável. Veja o
              que eles têm a dizer sobre a experiência em nossa barbearia.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 mt-auto"
          >
            <div className="aspect-square overflow-hidden rounded-sm group cursor-pointer relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-300 z-10"></div>
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBt5eXqvQVQMsOh3ktaSL2zsDP6VXrbERaDlG4ZpBvdVpxRtSUqVQEW0a3jdx3Qgkc3GkXgDDPimEWjQHoLrHCxbgtj0gpr-LjA1imE8e6eeohfPUdOnsNUmhzwIV4KB6aVrjbuAZsFFriKlJWNbLFs-06ROzOjiFT1qkXtF7c2At4flJEmtN7gC1H1sDNNQGEV6EpRz1htUrbE_1mIl7_AdGYKMnUuDP8dpdhs3trl6sf23t5N7eXIk2tf6qC8N6g0i8cZ5F-8uDo"
                alt="Miniatura retrato do cliente"
                fill
                unoptimized
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="aspect-square overflow-hidden rounded-sm group cursor-pointer relative">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-300 z-10"></div>
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB1xk4AioTirmmhDAyj710pBB9IJixEVMbYJkSmPBrn9XDhWtHKvd1FGQgXg_z8wmKWX3pGfCYO1WtOMn2bNHdTaNQBXrX_FrX6VZ6kq4DPZRhY67AhmYAHtsUQb5G9HihQl9AP8GbXVJjz4YuOHYtQ-OlKf97Nl2LX8h4Z92bTCi3OgTeFMgEDjhm9gdlL4YE9C1yr4m-08sc5at54KVXCJ2chVLuWyIf9XropulpXUVFEZqzvKeJOijaP1UtuH3Mb59vFQleH5s"
                alt="Miniatura cliente cortando cabelo"
                fill
                unoptimized
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-4 h-full relative group"
        >
          <div className="aspect-[3/4] w-full overflow-hidden rounded-sm shadow-xl relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNEP5QcIdtVrinKNnpFFTEDIhGk8O0CHEO7g0jgOH7SC2uSzPtwxNcmV9bsP0CwLVgCJFii2X_xSRGmbfmhRu_6Q-ujIFe5zKv6ueYxm3X_b9lYznW1VjS4DwL82TYTjEw2LVHXYSzrREfoQna2eeaOu7HfcqDXy-tidaTz-KPiD_eWt0S6YXkaxLiDbUzvYzCigC_1tqgA74409kG4DKpkwAITuAxHfLn9lQAiSr1FuAwB0LW3LhOpuC9G_T16PHuBeEOMq61Ic0"
              alt="Cliente em destaque João Silva"
              fill
              unoptimized
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-tertiary/20 -z-10 rounded-full blur-xl dark:bg-tertiary/10"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="lg:col-span-4 flex flex-col justify-center lg:pl-8 mt-8 lg:mt-0"
        >
          <div className="relative">
            <span className="absolute -top-6 -left-4 text-8xl text-tertiary/20 dark:text-tertiary/10 font-serif leading-none select-none">
              &quot;
            </span>
            <h3 className="text-3xl font-display font-bold mb-4">João Silva</h3>
            <p className="text-muted-foreground font-sans text-lg leading-relaxed mb-6 relative z-10">
              Profissionais incríveis! Fizeram um excelente trabalho na minha
              barba e cabelo. O ambiente é muito relaxante, me senti renovado ao
              sair de lá. Recomendo fortemente.
            </p>

            <div className="flex items-center space-x-1 mb-8 text-tertiary">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button className="w-12 h-12 flex items-center justify-center border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 rounded-sm group">
                <ChevronLeft className="w-6 h-6 transform group-hover:-translate-x-0.5 transition-transform" />
              </button>
              <button className="w-12 h-12 flex items-center justify-center bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300 rounded-sm group shadow-lg shadow-secondary/20">
                <ChevronRight className="w-6 h-6 transform group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
