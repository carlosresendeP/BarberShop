"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Facebook, Youtube, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen flex flex-col transition-colors duration-300">
      {/* Hero Section */}
      <header className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-gray-900">
        {/* Full Width Background Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <Image
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2670&auto=format&fit=crop"
            alt="Barber Shop Interior"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Improved Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-black/40 z-0" />
        </motion.div>

        <div className="relative z-4 max-w-7xl mx-auto w-full px-4 md:px-12 h-full flex flex-col justify-center">
          <div className="flex flex-col lg:flex-row h-full">
            <div className="w-full lg:w-2/3 flex h-full pt-28 pb-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="hidden md:flex flex-col justify-end gap-6 mr-8 pb-12 border-r border-gray-700/50 pr-6"
              >
                <Link
                  href="#"
                  className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </Link>
                <Link
                  href="#"
                  className="text-gray-400 hover:text-brand-primary hover:scale-110 transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </Link>

                <div className="h-12 w-[1px] bg-gray-700 mx-auto mt-2" />
              </motion.div>

              <div className="flex flex-col justify-center max-w-xl text-left">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-brand-tertiary text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-4 block"
                >
                  Aperfeiçoamento {" "}
                  <span className="text-gray-300 font-normal">
                    Para o Homen Moderno
                  </span>
                </motion.span>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-medium leading-[0.9] mb-6 drop-shadow-lg"
                >
                  Barber <br />{" "}
                  <span className="italic font-normal text-gray-200">Shop</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="text-gray-300 text-sm md:text-base leading-relaxed mb-10 max-w-md font-light drop-shadow-md"
                >
                  Descubra uma experiência de aperfeiçoamento de higiene pessoal projetada para homens que valorizam estilo, confiança e excelência. Sentar, relaxar e deixar nossos barbeiros criar seu look perfeito.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="flex items-center gap-4"
                >
                  <Button className="group bg-brand-cta hover:bg-brand-cta/90 hover:scale-105 active:scale-95 text-white text-xs font-bold uppercase tracking-widest px-8 py-7 rounded-none flex items-center gap-2 transition-all duration-300 shadow-xl hover:shadow-brand-cta/40">
                    Agende um Horário
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 group-hover:scale-110 transition-transform" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
