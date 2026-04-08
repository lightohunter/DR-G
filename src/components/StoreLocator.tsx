import React, { useState } from "react";
import { MapPin, Navigation, Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const MOCK_STORES = [
  { name: "Target", address: "123 Main St, Waco, TX", distance: "0.5 miles" },
  { name: "Walmart Supercenter", address: "456 Oak Ave, Waco, TX", distance: "1.2 miles" },
  { name: "H-E-B", address: "789 Pine Rd, Waco, TX", distance: "2.1 miles" },
  { name: "7-Eleven", address: "101 Elm St, Waco, TX", distance: "2.8 miles" },
];

export default function StoreLocator() {
  const [zip, setZip] = useState("");
  const [loading, setLoading] = useState(false);
  const [stores, setStores] = useState<typeof MOCK_STORES | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setStores(MOCK_STORES);
      setLoading(false);
    }, 1000);
  };

  const handleGeo = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(() => {
        setStores(MOCK_STORES);
        setLoading(false);
      }, () => {
        setLoading(false);
        alert("Could not get location. Please enter ZIP code.");
      });
    }
  };

  return (
    <section id="locator" className="bg-drpepper-cream py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 font-heading text-4xl font-bold text-drpepper-maroon md:text-5xl">
              FIND YOUR FIX
            </h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Can't wait for that unique blend of 23 flavors? Use our store locator to find Dr Pepper at a retailer near you.
            </p>

            <form onSubmit={handleSearch} className="mb-8 flex gap-2">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Enter ZIP code or City"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  className="h-12 border-drpepper-maroon/20 pl-10 focus-visible:ring-drpepper-maroon"
                />
              </div>
              <Button type="submit" disabled={loading} className="h-12 bg-drpepper-maroon px-8 font-bold text-drpepper-cream hover:bg-drpepper-maroon-dark">
                {loading ? "SEARCHING..." : "SEARCH"}
              </Button>
            </form>

            <Button
              variant="outline"
              onClick={handleGeo}
              className="mb-8 w-full border-drpepper-maroon text-drpepper-maroon hover:bg-drpepper-maroon hover:text-white"
            >
              <Navigation className="mr-2 h-4 w-4" />
              USE MY CURRENT LOCATION
            </Button>

            <div className="space-y-4">
              {stores?.map((store, i) => (
                <Card key={i} className="border-none bg-white shadow-sm transition-shadow hover:shadow-md">
                  <CardContent className="flex items-center justify-between p-4">
                    <div>
                      <h4 className="font-bold text-drpepper-maroon">{store.name}</h4>
                      <p className="text-sm text-muted-foreground">{store.address}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold text-drpepper-gold">{store.distance}</span>
                      <p className="text-[10px] font-bold uppercase text-muted-foreground">Away</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative min-h-[400px] overflow-hidden rounded-3xl bg-drpepper-maroon/5 shadow-inner lg:min-h-full">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-97.1467,31.5493,12,0/800x800?access_token=pk.eyJ1IjoiYWlzdHVkaW8iLCJhIjoiY2x1eHh4eHh4eHh4eHh4eHh4eHh4eHh4In0')] bg-cover bg-center opacity-40 grayscale"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-drpepper-maroon text-drpepper-cream shadow-xl">
                  <Search className="h-8 w-8" />
                </div>
                <p className="font-bold text-drpepper-maroon">MAP VIEW UNAVAILABLE</p>
                <p className="text-xs text-muted-foreground">Interactive map requires API configuration</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
