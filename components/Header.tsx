"use client";

import Link from "next/link";
import { Scissors, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <nav className="absolute w-full z-99 top-0 left-0 bg-transparent py-6 px-4 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-16 h-16 rounded-full border border-gray-400/30 flex items-center justify-center bg-black/20 backdrop-blur-sm group-hover:border-brand-primary transition-colors duration-500">
            <div className="text-center flex flex-col items-center">
              <span className="block text-[10px] tracking-widest uppercase text-gray-300">
                Est.
              </span>
              <Scissors className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" />
              <span className="block text-[10px] tracking-widest uppercase text-gray-300">
                2018
              </span>
            </div>
            <svg
              className="absolute w-full h-full animate-spin-slow"
              style={{ animationDuration: "20s" }}
              viewBox="0 0 100 100"
            >
              <path
                d="M 12, 50 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                fill="transparent"
                id="curve"
              />
              <text className="text-[9px] uppercase font-bold tracking-[3px] fill-gray-400 group-hover:fill-brand-primary transition-colors duration-500">
                <textPath href="#curve">
                  Barber Shop • Melhor Para Você •
                </textPath>
              </text>
            </svg>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-semibold text-gray-300">
          <Link
            href="#about"
            className="hover:text-primary hover:scale-105 transition-all"
          >
            Sobre Nós
          </Link>
          <Link
            href="#services"
            className="flex items-center gap-1 hover:text-primary hover:scale-105 transition-all"
          >
            Serviços
          </Link>
          <Link
            href="#gallery"
            className="hover:text-primary hover:scale-105 transition-all"
          >
            Galeria
          </Link>
          <Link
            href="#reviews"
            className="hover:text-primary hover:scale-105 transition-all"
          >
            Avaliações
          </Link>
          <Link
            href="#contact"
            className="hover:text-primary hover:scale-105 transition-all"
          >
            Contato
          </Link>
        </div>

        <div className="hidden md:block">
          <Link href="#services">
            <Button className="bg-transparent hover:scale-105 hover:bg-primary/50 active:scale-95 text-white text-xs font-bold 
            uppercase tracking-widest px-6 py-6 rounded-none transition-all duration-300 shadow-lg hover:shadow-brand-primary/30">
              Ver Serviços
            </Button>
          </Link>
        </div>

        <button
          className="md:hidden text-white hover:scale-110 transition-transform"
          aria-label="Open Menu"
        >
          <Menu className="w-8 h-8" />
        </button>
      </div>
    </nav>
  );
}
