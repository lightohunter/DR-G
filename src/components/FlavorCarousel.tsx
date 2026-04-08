import { motion } from "motion/react";
import { FLAVORS } from "../constants";
import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

export default function FlavorCarousel() {
  return (
    <section id="flavors" className="bg-drpepper-cream py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-heading text-4xl font-bold text-drpepper-maroon md:text-5xl">
            CHOOSE YOUR CHARACTER
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            From the original 23 flavors to our latest limited releases, there's a Dr Pepper for every mood and every moment.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto w-full max-w-6xl"
        >
          <CarouselContent className="-ml-4">
            {FLAVORS.map((flavor) => (
              <CarouselItem key={flavor.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="overflow-hidden border-none bg-white shadow-xl">
                    <CardContent className="p-0">
                      <div className="relative aspect-[4/5] overflow-hidden">
                        <img
                          src={flavor.image}
                          alt={flavor.name}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                          <div className="mb-2 flex gap-2">
                            {flavor.tags.map(tag => (
                              <span key={tag} className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase backdrop-blur-sm">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="font-heading text-2xl font-bold">{flavor.name}</h3>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="mb-6 text-sm text-muted-foreground">
                          {flavor.description}
                        </p>
                        <button className="w-full rounded-full border-2 border-drpepper-maroon py-2 text-sm font-bold text-drpepper-maroon transition-all hover:bg-drpepper-maroon hover:text-white">
                          LEARN MORE
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-4">
            <CarouselPrevious className="static translate-y-0 border-drpepper-maroon text-drpepper-maroon hover:bg-drpepper-maroon hover:text-white" />
            <CarouselNext className="static translate-y-0 border-drpepper-maroon text-drpepper-maroon hover:bg-drpepper-maroon hover:text-white" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
