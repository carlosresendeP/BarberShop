import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Chatbot } from "@/components/Chatbot";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <About />
      <Chatbot />
    </main>
    
  );
}
