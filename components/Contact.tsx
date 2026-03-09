"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Smartphone, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background"
    >
      <div className="max-w-7xl mx-auto mb-16">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 text-foreground">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/2"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">
                Fale Conosco
              </span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold leading-tight">
              Entre em Contato
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:w-1/3"
          >
            <p className="text-muted-foreground text-sm leading-relaxed">
              Estamos prontos para oferecer a melhor experiência em barbearia.
              Tire suas dúvidas, faça agendamentos ou venha nos visitar.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto bg-secondary text-secondary-foreground rounded-lg overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Info Side */}
          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center border-r border-border/10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-4 text-tertiary">
                  Localização
                </h3>
                <div className="flex items-start gap-3 text-secondary-foreground/80">
                  <MapPin className="text-tertiary min-w-5 w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium text-secondary-foreground">
                      Unidade Centro
                    </p>
                    <p className="text-sm opacity-70 mt-1">
                      Av. Paulista, 1000
                      <br />
                      São Paulo, SP 01310-100
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-4 text-tertiary">
                  Ligue / WhatsApp
                </h3>
                <div className="flex items-start gap-3 text-secondary-foreground/80">
                  <Smartphone className="text-tertiary min-w-5 w-5 h-5 mt-1" />
                  <div>
                    <p className="font-medium text-secondary-foreground">
                      (11) 99999-9999
                    </p>
                    <p className="text-sm opacity-70 mt-1">
                      Disponível em horário comercial
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="font-display text-xl md:text-2xl font-semibold mb-6 text-tertiary">
                Horário de Funcionamento
              </h3>
              <div className="w-full text-sm text-secondary-foreground/80 space-y-3">
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Segunda-feira
                  </span>
                  <span>Fechado</span>
                </div>
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Terça-feira
                  </span>
                  <span>9:00 - 20:00</span>
                </div>
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Quarta-feira
                  </span>
                  <span>9:00 - 20:00</span>
                </div>
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Quinta-feira
                  </span>
                  <span>9:00 - 21:00</span>
                </div>
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Sexta-feira
                  </span>
                  <span>9:00 - 21:00</span>
                </div>
                <div className="flex justify-between pb-2">
                  <span className="font-medium text-secondary-foreground">
                    Sábado
                  </span>
                  <span>9:00 - 18:00</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Image Side */}
          <div className="relative h-64 lg:h-auto min-h-[400px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkEjEi2fMlRYfwKRT1W5uW5KaUSNtWGMqawNrCURiwOBBEhheLJ52k8feNXhHxAD2yt9YmTT8SPIF-wBXuxzyBIk05wnPVMJYgJ0U9qUIdSDgEjXZ2QEUm95bQsig7DZZce82QMKYN_QlXoYvsAK25DfXVWPsEYDOwzcN2QKLr0EP40dbgebyuj0DzNykxogUHQzwAs9OjdAtB8SFslCildo7jt9VyXt5d2aiWpH_MMTacn8gCjG3h35np2HwKiP2vxUG0rc2n3dk"
              alt="Barbearia por dentro"
              fill
              unoptimized
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* The mix-blend-multiply adds that moody dark feel to the image */}
            <div className="absolute inset-0 bg-secondary/30 dark:bg-black/40 mix-blend-multiply"></div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-7xl mx-auto mt-24"
      >
        <div className="bg-card text-card-foreground border border-border rounded-lg p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight uppercase">
                Agende Seu <br />
                Horário Hoje
              </h2>
            </div>
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-colors px-8 py-4 rounded font-semibold text-sm uppercase tracking-wide flex items-center gap-2 group shadow-lg">
              Agendar Agora
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
