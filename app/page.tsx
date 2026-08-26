"use client"
import Recentstories from "@/components/Recentstories";
import CarouselSpacing from "@/components/CarrouselExpert";
import Services from "@/components/Services"
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Partenairs from "@/components/Partenairs";
import FieldDemo from "@/components/ContactForm"

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black overflow-x-hidden">
      <Hero />
      <About/>
      <Services />
      <Stats />
      <CarouselSpacing />
      <Partenairs />
      <Recentstories />
      <FieldDemo />
    </div>
  );
}
