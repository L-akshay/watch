import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Collection } from "@/components/sections/Collection";
import { Craftsmanship } from "@/components/sections/Craftsmanship";
import { Heritage } from "@/components/sections/Heritage";
import { Testimonials } from "@/components/sections/Testimonials";
import { JapaneseDivider } from "@/components/shared/JapaneseDivider";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <JapaneseDivider variant="brush" />
      <Philosophy />
      <JapaneseDivider variant="enso" />
      <Collection />
      <JapaneseDivider variant="dots" className="bg-sumi" />
      <Craftsmanship />
      <JapaneseDivider variant="brush" />
      <Heritage />
      <JapaneseDivider variant="enso" />
      <Testimonials />
    </main>
  );
}
