import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { About } from "@/components/About";
import { Chatbot } from "@/components/Chatbot";
import WhyChooseUs from "@/components/WhyChooseUs";
import ServicePackages from "@/components/ServicePackages";
import MidPageCTA from "@/components/MidPageCTA";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <About />
      <WhyChooseUs />
      <ServicePackages />
      <MidPageCTA />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
