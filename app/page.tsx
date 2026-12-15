import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Experience } from "../components/Experience";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Motion } from "../components/Motion";
import { Navbar } from "../components/Navbar";
import { SelectedWork } from "../components/SelectedWork";
import { Services } from "../components/Services";

export default function Portfolio() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-accentInk"
      >
        Skip to content
      </a>
      <Motion />
      <Navbar />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <Services />
        <Experience />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
