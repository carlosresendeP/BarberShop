"use client";

import { motion, Variants } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";

const packages = [
  {
    title: "Combo Mensal",
    price: "R$ 80",
    oldPrice: "R$ 100",
    desc: "Ótimo para agendas cheias, este combo oferece um visual afiado em pouco tempo. Ideal para uma renovação rápida.",
    features: [
      "Um Corte Clássico",
      "Modelagem de Barba Simples",
      "Lavagem Especial",
      "Finalização com Pomada",
    ],
    bgColor: "bg-card border border-border",
    textColor: "text-card-foreground",
    descColor: "text-muted-foreground",
    iconColor: "text-primary",
    buttonBg: "bg-primary",
    buttonHover: "hover:bg-primary/90",
    buttonText: "text-primary-foreground",
    popular: false,
  },
  {
    title: "Combo Executivo Mensal",
    price: "R$ 140",
    oldPrice: "R$ 180",
    desc: "Luxo e consistência definidos. O pacote definitivo para o cavalheiro que valoriza cuidados regulares e completos.",
    features: [
      "Corte Completo Tesoura/Máquina",
      "Barboterapia c/ Toalha Quente",
      "Tratamento Capilar Hidratante",
      "Design de Sobrancelha",
      "Agendamento Prioritário",
    ],
    bgColor: "bg-primary",
    textColor: "text-secondary-foreground",
    descColor: "text-secondary-foreground/80",
    iconColor: "text-tertiary",
    buttonBg: "bg-tertiary",
    buttonHover: "hover:bg-tertiary/90",
    buttonBorder: "border border-secondary-foreground/20",
    buttonText: "text-primary",
    popular: true,
  },
  {
    title: "Combo Quinzenal",
    price: "R$ 120",
    oldPrice: "R$ 150",
    desc: "Mantenha o estilo sempre em dia com visitas regulares. A escolha perfeita para quem gosta de estar impecável.",
    features: [
      "Dois Cortes Clássicos no Mês",
      "Acabamento (Pezinho) Grátis",
      "10% Off em Produtos",
      "Limpeza Facial Básica",
    ],
    bgColor: "bg-card border border-border",
    textColor: "text-card-foreground",
    descColor: "text-muted-foreground",
    iconColor: "text-primary",
    buttonBg: "bg-primary",
    buttonHover: "hover:bg-primary/90",
    buttonText: "text-primary-foreground",
    popular: false,
  },
];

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
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function ServicePackages() {
  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary dark:bg-background-dark relative overflow-hidden font-sans antialiased transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span className="text-xs font-semibold tracking-widest text-white uppercase opacity-80">
                Pacotes
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">
              Escolha Seu Pacote Ideal
            </h2>
            <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base leading-relaxed font-light opacity-90">
              Opções flexíveis para manter seu visual sempre impecável, com o
              melhor custo-benefício e atendimento de primeira linha.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`${pkg.bgColor} p-8 flex flex-col h-full shadow-lg transition-all duration-300 ${
                pkg.popular
                  ? "relative transform lg:-translate-y-4 lg:scale-105 z-20 shadow-xl"
                  : "group hover:transform hover:-translate-y-1"
              }`}
            >
              <div className="mb-6">
                <h3
                  className={`text-xs font-bold tracking-widest uppercase mb-4 font-sans ${pkg.textColor}`}
                >
                  {pkg.title}
                </h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span
                    className={`text-4xl font-display font-bold ${
                      pkg.popular ? "text-white" : "text-black dark:text-white"
                    }`}
                  >
                    {pkg.price}
                  </span>
                  <span
                    className={`text-xs line-through ${
                      pkg.popular
                        ? "text-black/60 dark:text-white/60"
                        : "text-gray-500"
                    }`}
                  >
                    {pkg.oldPrice}
                  </span>
                </div>
                <p
                  className={`text-sm leading-relaxed mt-4 h-16 ${pkg.descColor}`}
                >
                  {pkg.desc}
                </p>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className={`w-4 h-4 mt-0.5 ${pkg.iconColor}`} />
                    <span
                      className={`text-xs font-semibold uppercase tracking-wide ${pkg.textColor}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3.5 text-xs font-bold uppercase tracking-widest transition-colors 
                  ${pkg.buttonBg} ${pkg.buttonText} ${pkg.buttonHover} ${pkg.buttonBorder || ""}`}
              >
                Agendar Horário
              </button>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mt-12 relative z-10"
        >
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 flex items-center gap-4 rounded-sm border border-white/10">
            <button className="text-white hover:text-tertiary transition-colors disabled:opacity-50">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-medium text-white tracking-widest">
              1 / 3
            </span>
            <button className="text-white hover:text-tertiary transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
            <button className="text-white hover:text-tertiary transition-colors ml-2 border-l border-white/20 pl-4">
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
