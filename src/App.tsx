/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FlavorCarousel from "./components/FlavorCarousel";
import FlavorQuiz from "./components/FlavorQuiz";
import StoreLocator from "./components/StoreLocator";
import Footer from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen selection:bg-drpepper-gold selection:text-drpepper-maroon">
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-1 bg-drpepper-gold origin-left"
        style={{ scaleX }}
      />
      
      <Navbar />
      
      <main>
        <Hero />
        <FlavorCarousel />
        <FlavorQuiz />
        <StoreLocator />
        
        {/* Heritage Section */}
        <section id="heritage" className="bg-white py-24">
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border-2 border-drpepper-maroon/10"></div>
                <img
                  src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=1200"
                  alt="Dr Pepper Heritage"
                  className="relative z-10 rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 z-20 hidden rounded-2xl bg-drpepper-gold p-8 shadow-xl md:block">
                  <p className="font-heading text-4xl font-black text-drpepper-maroon">140+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-drpepper-maroon/60">Years of Flavor</p>
                </div>
              </div>
              
              <div>
                <span className="mb-4 inline-block text-sm font-bold uppercase tracking-widest text-drpepper-maroon">
                  SINCE 1885
                </span>
                <h2 className="mb-8 font-heading text-5xl font-bold text-drpepper-maroon md:text-6xl">
                  A STORY IN EVERY SIP
                </h2>
                <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
                  <p>
                    Dr Pepper is the oldest major soft drink in the United States. It was first served in 1885 at Morrison's Old Corner Drug Store in Waco, Texas.
                  </p>
                  <p>
                    Charles Alderton, a young pharmacist, created the unique flavor by experimenting with various fruit syrups. He wanted to capture the smell of the drug store—a blend of fruit and spice.
                  </p>
                  <p>
                    Today, that same secret recipe of 23 flavors continues to delight millions of fans who know that there's simply nothing like a Dr Pepper.
                  </p>
                </div>
                <button className="mt-10 rounded-full bg-drpepper-maroon px-8 py-4 font-bold text-drpepper-cream transition-all hover:bg-drpepper-maroon-dark hover:shadow-lg">
                  READ OUR FULL STORY
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

