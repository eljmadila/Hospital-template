import { FaFacebookF, FaLinkedinIn, FaInstagram, FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import teams from "@/lib/team"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function CarouselSpacing() {
  return (
    <div className="flex flex-col gap-8 justify-center items-center p-8 md:p-16 lg:p-24 w-full">
      <div className="flex flex-col justify-center items-center text-center px-4">
        <h1 className='font-bold text-2xl'>TEAM <span className='text-blue-600'>EXPERTS</span></h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ratione aspernatur cum dolores.</p>
      </div>

      <Carousel
        className="w-full max-w-5xl px-12"
        plugins={[
          Autoplay({
            delay: 2000,
          }),
        ]}
      >
        <CarouselContent className="-ml-1">
          {teams.map((team) => (
            <CarouselItem key={team.id} className="basis-full md:basis-1/2 lg:basis-1/3 pl-4">
              <div className="p-2">
                <Card className="overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 rounded-2xl bg-white dark:bg-neutral-900">
                  <CardContent className="flex flex-col items-center justify-center p-0">
                    <div className="relative w-full aspect-square overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={team.image}
                        alt={team.name}
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    <div className="flex flex-col items-center gap-3 px-6 py-6 text-center w-full">
                      <span className="text-xl font-semibold tracking-tight">
                        {team.name}
                      </span>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {team.description || "Lorem ipsum dolor sit amet consectetur adipisicing elit."}
                      </p>

                      <div className="flex justify-center gap-3 mt-2">
                        
                        <a href="#"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-blue-700 hover:text-white transition-colors duration-200"
                        >
                          <FaFacebookF size={14} />
                        </a>
                        
                        <a href="#"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-black hover:text-white transition-colors duration-200"
                        >
                          <FaXTwitter size={14} />
                        </a>
                        
                        <a href="#"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-pink-600 hover:text-white transition-colors duration-200"
                        >
                          <FaInstagram size={14} />
                        </a>
                        
                        <a href="#"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-red-600 hover:text-white transition-colors duration-200"
                        >
                          <FaPinterest size={14} />
                        </a>
                        
                        <a  href="#"
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-foreground hover:bg-blue-700 hover:text-white transition-colors duration-200"
                        >
                          <FaLinkedinIn size={14} />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}