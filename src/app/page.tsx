import Header from "@/components/landing/header";
import Hero from "@/components/landing/hero";
import About from "@/components/landing/about";
import Features from "@/components/landing/features";
import Stories from "@/components/landing/stories";
import Platform from "@/components/landing/platform";
import Footer from "@/components/landing/footer";

export default function LandingPage() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Features />
      <Stories />
      <Platform />
      <Footer />
    </main>
  );
}

