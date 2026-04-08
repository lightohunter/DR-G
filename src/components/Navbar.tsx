import { motion } from "motion/react";
import { Droplets } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-drpepper-cream/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <motion.div
            initial={{ rotate: -10 }}
            whileHover={{ rotate: 10 }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-drpepper-maroon text-drpepper-cream"
          >
            <Droplets className="h-6 w-6" />
          </motion.div>
          <span className="font-heading text-xl font-bold tracking-tighter text-drpepper-maroon">
            DR PEPPER
          </span>
        </div>
        
        <div className="hidden items-center gap-8 md:flex">
          <a href="#flavors" className="text-sm font-medium hover:text-drpepper-maroon transition-colors">Flavors</a>
          <a href="#quiz" className="text-sm font-medium hover:text-drpepper-maroon transition-colors">Find Your Flavor</a>
          <a href="#locator" className="text-sm font-medium hover:text-drpepper-maroon transition-colors">Store Locator</a>
          <a href="#heritage" className="text-sm font-medium hover:text-drpepper-maroon transition-colors">Our Heritage</a>
        </div>

        <button className="rounded-full bg-drpepper-maroon px-6 py-2 text-sm font-bold text-drpepper-cream hover:bg-drpepper-maroon-dark transition-all">
          BUY NOW
        </button>
      </div>
    </nav>
  );
}
