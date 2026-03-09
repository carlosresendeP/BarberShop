"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function MidPageCTA() {
  return (
    <>
      <section className="relative w-full py-24 bg-surface-dark bg-gray-950 overflow-hidden">
        <div className="container mx-auto px-4 relative z-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 lg:gap-20">
            {/* Imagem Esquerda */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/3 hidden md:block hover:rotate-0 transition-transform duration-700 ease-out"
            >
              <div className="relative group h-64 lg:h-80 w-full overflow-hidden rounded shadow-2xl border-2 border-border/10">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAcdgFTNQt_HSiH2UzRMTDwRScLhfFF_0eVm4N0xdvYTFbRmhRnLe9V-3u7xjMUwv0dsUrjR2VeUGWxumQY2t9XGVH0DEdin5cuLCCyxl-58LBUxfe5pwLCVUfhpm9wmV5oMWKu6XyfcHIMMEun4cxf1qm6_MW48mkYpaRmHMtSUndDinWt_fxQm74ExcndMwZjEDyhuU_RvR46WZyfREADdiGjvC_nC-FUJ_lWRZStgI3p827RB-MDk52GoJLXwzRTZKjyePSJdA"
                  alt="Barbeiro ajustando a iluminação enquanto o cliente aguarda"
                  fill
                  unoptimized
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </motion.div>

            {/* Conteúdo Central */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/3 text-center flex flex-col items-center justify-center"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight drop-shadow-md">
                Agende Seu <br />
                <span className="text-tertiary italic font-normal">
                  Horário na Barbearia
                </span>{" "}
                <br />
                Hoje
              </h2>
              <p className="text-gray-300 mb-10 max-w-sm mx-auto font-light leading-relaxed">
                Visite-nos, ligue ou agende online — estamos aqui para realçar o
                seu estilo todos os dias.
              </p>
              <button className="bg-primary text-primary-foreground font-bold py-4 px-8 rounded flex 
              items-center gap-3 transition-all duration-300 shadow-lg hover:-translate-y-1 uppercase tracking-wider text-sm cursor-pointer
              hover:bg-tertiary/90             
               ">
                <span>Agendar Horário</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Imagem Direita */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 2 }}
              whileInView={{ opacity: 1, x: 0, rotate: 2 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/3 hidden md:block hover:rotate-0 transition-transform duration-700 ease-out"
            >
              <div className="relative group h-64 lg:h-80 w-full overflow-hidden rounded shadow-2xl border-2 border-border/10">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8zdVjgIA6OPDtSLeEcRJevLw0nm1XLe6rWLA_qVpwnbVF9qvdv2_Ln_YJcf2kmgZcKRBmbw7VpJCSdksEeTrNY1y1aDw-kjA01v3WtXG_6B4XW9VQtxnFuSzJtPI9jjKjhrXjVl7MWYUOcHLyVYU-hp_LGtS1wIW87awRxs3EUqxwv8qWS6_-u8P8TNKKjUZS76Raeloqbcud3wXPGwP_Tqdg6Vsl-6HZ4USy0q_dIa38qsOv-85Pqy_GRgMxp1JeSiNQTI3QxHk"
                  alt="Homem estiloso cortando o cabelo em uma barbearia moderna"
                  fill
                  unoptimized
                  className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
            </motion.div>
          </div>

          {/* Imagem Mobile */}
          <div className="mt-12 md:hidden w-full h-64 overflow-hidden rounded shadow-lg relative">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYW6ReaiXwvgnnEeKXZWfNrr2KFgXikiy8MCRFLIjb0EqSN_cV9gU18e6rVNNEKWTYJP-LmADRsAhor3rYOr79Y8WGPrUGWpJoKmCtzVLM6PSjFL_1up2wx6JTJSlp4YzMgRSVWQXrrhPlT-MzEm8WbY8dXTzjHhliTyxRtuDuTuWEg55fRtKtQEAweWOX6gGSpSfWAQGje56BKa_HCcAqXoGLii766vsc2osA5TpVBeWE1qJY2hd1FPDISRzcXt0ZyEJNzHCYB5k"
              alt="Ferramentas de barbeiro em zoom"
              fill
              unoptimized
              className="object-cover w-full h-full grayscale opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10"></div>
          </div>
        </div>
      </section>
    </>
  );
}
