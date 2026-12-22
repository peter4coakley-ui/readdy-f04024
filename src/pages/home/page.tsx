import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Seo from "@/pages/_shared/Seo";

export default function Home() {
  return (
    <div className="min-w-0 bg-crest-cream">
      <Seo
        title="Drone Ops 4U | Aerial Photography & Videography | El Paso, TX"
        description="Drone Ops 4U provides professional aerial photography and videography for real estate, commercial and social media projects across El Paso, TX."
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}