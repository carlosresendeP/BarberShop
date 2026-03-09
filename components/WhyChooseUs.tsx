"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";

const features = [
  {
    num: "1",
    title: "Clientes Satisfeitos",
    desc: "Priorizamos um atendimento amigável e habilidade artesanal para garantir que cada cliente saia com um sorriso e confiança.",
    bgColor: "bg-secondary dark:bg-[#2A1624]",
    numColor:
      "text-white opacity-20 group-hover:opacity-100 group-hover:text-tertiary",
    titleColor: "text-white",
    descColor: "text-gray-300 font-light",
    glow: true,
    border: false,
  },
  {
    num: "2",
    title: "Ambiente Relaxante",
    desc: "Entre em um espaço projetado para o seu conforto — iluminação suave, assentos premium e uma atmosfera cuidadosamente criada para homens.",
    bgColor: "bg-gray-100 dark:bg-[#1a1f2e]",
    numColor: "text-gray-300 dark:text-gray-600 group-hover:text-primary",
    titleColor: "text-gray-900 dark:text-white",
    descColor: "text-gray-600 dark:text-gray-400",
    glow: false,
    border: true,
    borderHover: "hover:border-primary",
  },
  {
    num: "3",
    title: "Atendimento Personalizado",
    desc: "Seu estilo, suas regras. Dedicamos tempo para entender suas preferências antes de iniciar qualquer corte ou tratamento.",
    bgColor:
      "bg-gray-50 dark:bg-background-dark border border-gray-200 dark:border-gray-800",
    numColor: "text-gray-200 dark:text-gray-700 group-hover:text-cta",
    titleColor: "text-gray-900 dark:text-white",
    descColor: "text-gray-600 dark:text-gray-400",
    glow: false,
    border: false,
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

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="py-16 md:py-24 relative overflow-hidden bg-background-light dark:bg-background-dark font-sans antialiased text-gray-800 dark:text-gray-200"
    >
      <div className="container mx-auto px-6 mb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
            Por Que a Nossa Barbearia <br /> É Para Você?
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full"></div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-8 items-stretch max-w-7xl mx-auto">
          <motion.div
            className="flex flex-col space-y-4 justify-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className={`group relative overflow-hidden p-8 md:p-10 transition-all duration-300 hover:shadow-xl rounded-sm ${feature.bgColor} ${
                  feature.border
                    ? `border-l-4 border-transparent ${feature.borderHover}`
                    : ""
                }`}
              >
                <div className="flex items-start gap-6 relative z-10">
                  <span
                    className={`font-display text-6xl md:text-7xl font-bold transition-all duration-300 leading-none ${feature.numColor}`}
                  >
                    {feature.num}
                  </span>
                  <div className="flex-1 pt-2">
                    <h3
                      className={`font-display text-2xl md:text-3xl font-bold mb-3 ${feature.titleColor}`}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className={`text-sm md:text-base leading-relaxed ${feature.descColor}`}
                    >
                      {feature.desc}
                    </p>
                  </div>
                </div>
                {feature.glow && (
                  <div className="absolute bottom-0 right-0 w-24 h-24 bg-tertiary opacity-10 rounded-full blur-2xl transform translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity pointer-events-none"></div>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[400px] lg:h-auto mt-8 lg:mt-0 lg:ml-8 overflow-hidden rounded-sm shadow-2xl group"
          >
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXcuZdjE-zFH78cBtillgbvlU61IX5o7qn4wkKvJ9h5dzX5Vyn0qLWTWW61MTHDWYcE-HRdnu61sHdeRZSzFYcXOds35l30FjS7UK_kK2vtCqna9sSvs9O0PtSyl4OrR3pcWMzrV3d-lwbiAwxlb3Vb75Wzs-W0JlBd6Sry23AHQ3B2QBke83YD3--esERvBHmJAgWDq_d2HNxWSxFb-Bkbu9o1nXRH1l5PivCkYRpUV8jsSNCbYY8KL01VDxeHSv-EJiCx-m-PAc"
              alt="Barbeiro especialista aplicando tratamento com toalha quente em um cliente relaxado"
              fill
              unoptimized
              className="object-cover object-center transform transition-transform duration-700 group-hover:scale-105 filter sepia-[0.15]"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background-dark/90 to-transparent p-8 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-10">
              <p className="text-white font-display text-xl italic">
                &quot;Excelência em cada detalhe.&quot;
              </p>
            </div>
            <div className="absolute top-4 left-4 right-4 bottom-4 border border-white/20 pointer-events-none z-20"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
