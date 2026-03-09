"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, RefreshCw } from "lucide-react";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-20 px-4 md:px-8 lg:px-16 bg-background text-foreground transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-bg-dark">
            Nossa Galeria de Trabalhos
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto opacity-80"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-4 h-auto md:h-[800px]"
        >
          {/* Image 1 */}
          <div className="md:col-span-4 md:row-span-1 h-64 md:h-full relative group overflow-hidden rounded-sm">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJLSraH7sxa4MMG5TtPxh1m3SFGVo05Ia074y6b897N-Vin_A-83abljeDhaNTajl8gEIv6pHcuHWN28gLAJXJo2zoFb2DtcbR1dGsNO05n9GtZVqiXaIHoWdhi2OqAYBibpyJ9yLyNIabrRF0qiS9u1Q1TzqE7V6dz11VXuA4gLHsnfC0gT9XLOOv1irABRDj6iO4szoQ6-Fb-2lhbWDExq9ytwNv-7JQAauOiYqEuOVPEDhnPBhOsme11gZjcBnOmu4CcXYwrbg"
              alt="Barbeiro aparando a barba com precisão"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>

          {/* Image 2 */}
          <div className="md:col-span-4 md:row-span-1 h-64 md:h-full relative group overflow-hidden rounded-sm">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDulB_xisFjqiTQyTmKshoY0TEsepagvuoFHsHl-ZPJPU91-GeTrTfu4BTjMX3nzwVYJKQ2Y1DUIkIaeur_0l-Te5T2_qvvg8wifqxtcISkLQv4Zf8vs0zFy66P29T0kxlk-xa69dUgEEPFBHT574q744cGx07rl_JkEFPoqEIvs860SwHBNwe-lEa0XDkbEw6q0Hpq-4SxoxNWAbsAHZle5qoe16TF7ehgs0oeSK1QEH0mo1j5GmikT6Vrt3qQIOA8C7LlSrgN9OQ"
              alt="Barbeiro realizando barboterapia"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <span className="text-white font-display text-lg tracking-wide">
                Barba com Toalha Quente
              </span>
            </div>
          </div>

          {/* Image 3 */}
          <div className="md:col-span-4 md:row-span-1 h-64 md:h-full relative group overflow-hidden rounded-sm">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJnMOeKY8OCR1FQrTDRQtkL5RSeu7exnxJpQtUf5-IJvbGuF5bBN573MrlNGaLexMF1pAF_fWm_wkl9YPYLZlDJ9OxSzeK8XUjb5ds19njm5adC1FaHTxF9BCsQZk-bhvFFrFFjz-AWKJtb5XkTkYyvQPJXit0EYuC63YHUyILgBNxGYogrr-Bqh5TluBEi8QQ_E2Tq7WQ8qBDQNIzq27uglCDVoFE7RUN8yP2qPeOlnG_mUL_XZsUGM0_o6V6EZ6RQ9Zq1faqcwc"
              alt="Corte na tesoura"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105 filter sepia-[.25] hover:sepia-0"
            />
          </div>

          {/* Image 4 */}
          <div className="md:col-span-6 md:row-span-1 h-64 md:h-full relative group overflow-hidden rounded-sm">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCM7_fKBhGdLaeNLv2_FWl7U24fChKLb0x2k3ig9BrBjHkLHXSai9-gn2bFiK5nP49Uhp7hSWMJoqg-OK7Sz5Is49OBEOtuKddJYty2vKd08qp1CR1ukD5XSm9Ks1cwy5p65QDl0gak5VJZXGJ3Ss2sKSI9nOeQnYetjwjWTpQ2dsf_oU6DvHkHokefDwAsQC5Mnq_lHltxX-h4Tx2NS7BQ7FGwVp0uf7IID3lVpBgjBxogkzgd5irgSeA-PS_5PYgAJJ2uCKnerkw"
              alt="Cliente conferindo o corte no espelho"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>

          {/* Image 5 */}
          <div className="md:col-span-6 md:row-span-1 h-64 md:h-full relative group overflow-hidden rounded-sm">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAR1N1OFL_ny28gO5yAmdJcH2zr4GWMmS-AOUCGZFlp_LVjyeVDJZ7MeBM2t9TpToUt21l0pkl7T5LLTw2o9fsfa_lmNu7bxFeHDtPW3of6acbig99Nzbxe6xTx8gubDeYOtWx6Ifk7zSacFjTMHB1PRpdf97yqiJE9KyNB71SpkydRrSfL8icS6Al0Toqmtqpq34CvHSIzM72gNDKV1Ov2Eu4v8_boyUoPFdVBmANNU7dPKwCJ3PX7VDryerzjilVfstCb3x-27PU"
              alt="Barbeiro finalizando o cabelo"
              fill
              unoptimized
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-secondary/10 group-hover:bg-transparent transition-colors duration-300"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
