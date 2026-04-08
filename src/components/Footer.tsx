import { Droplets, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-drpepper-maroon-dark py-20 text-drpepper-cream">
      <div className="container mx-auto px-4">
        <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Droplets className="h-8 w-8 text-drpepper-gold" />
              <span className="font-heading text-2xl font-bold tracking-tighter">DR PEPPER</span>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              The oldest major soft drink in the United States. A unique blend of 23 flavors that's been refreshing the world since 1885.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-drpepper-gold transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-drpepper-gold transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-drpepper-gold transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-drpepper-gold transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-heading text-lg font-bold text-drpepper-gold">PRODUCTS</h4>
            <ul className="space-y-4 text-sm opacity-70">
              <li><a href="#" className="hover:opacity-100">Dr Pepper Original</a></li>
              <li><a href="#" className="hover:opacity-100">Dr Pepper Cherry</a></li>
              <li><a href="#" className="hover:opacity-100">Dr Pepper & Cream Soda</a></li>
              <li><a href="#" className="hover:opacity-100">Diet Dr Pepper</a></li>
              <li><a href="#" className="hover:opacity-100">Dr Pepper Zero Sugar</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-heading text-lg font-bold text-drpepper-gold">COMPANY</h4>
            <ul className="space-y-4 text-sm opacity-70">
              <li><a href="#" className="hover:opacity-100">Our Story</a></li>
              <li><a href="#" className="hover:opacity-100">Sustainability</a></li>
              <li><a href="#" className="hover:opacity-100">Careers</a></li>
              <li><a href="#" className="hover:opacity-100">Contact Us</a></li>
              <li><a href="#" className="hover:opacity-100">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-heading text-lg font-bold text-drpepper-gold">STAY PEPPERY</h4>
            <p className="mb-4 text-sm opacity-70">Join our newsletter for exclusive flavor drops and rewards.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-full bg-white/10 px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-drpepper-gold"
              />
              <button className="rounded-full bg-drpepper-gold px-4 py-2 text-sm font-bold text-drpepper-maroon hover:bg-white transition-colors">
                JOIN
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-xs opacity-50">
          <p>© 2026 Dr Pepper/Seven Up, Inc. All rights reserved. DR PEPPER is a registered trademark of Dr Pepper/Seven Up, Inc.</p>
          <div className="mt-4 flex justify-center gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
