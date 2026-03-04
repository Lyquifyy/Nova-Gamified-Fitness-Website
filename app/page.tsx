import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import RpgSystem from "@/components/RpgSystem";
import AppPreview from "@/components/AppPreview";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Features />
      <RpgSystem />
      <AppPreview />
      <Pricing />
      <Footer />
    </main>
  );
}
