'use client'

import Autoplay from "embla-carousel-autoplay"
import heros from "@/lib/hero"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"

function Hero() {
  return (
    <Carousel
      className="w-full relative"
      opts={{ loop: true }}
      plugins={[
        Autoplay({
          delay: 5000,
        }),
      ]}
    >
      <CarouselContent>
        {heros.map((hero) => (
          <CarouselItem key={hero.id}>
            <div
              style={{ backgroundImage: `url(${hero.image})` }}
              className="relative bg-cover bg-center bg-no-repeat h-screen w-full flex flex-col justify-center p-8 md:p-16 lg:p-24 gap-6 text-white"
            >
              <div className="absolute inset-0 bg-black/50" />
              <div className="relative z-10 flex flex-col gap-6 max-w-2xl">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-teal-500">{hero.title}</h1>
                <p className="text-xl">{hero.description}</p>
                <div>
                  <button className="bg-teal-500 hover:bg-teal-600 transition-all duration-300 text-white px-4 py-3 rounded font-bold text-sm cursor-pointer">
                    LEARN MORE
                  </button>
                </div>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-1 md:left-8 z-20 cursor-pointer py-8 rounded bg-transparent text-white" />
      <CarouselNext className="right-1 md:right-8 z-20 cursor-pointer py-8 rounded bg-transparent text-white" />
    </Carousel>
  )
}

export default Hero