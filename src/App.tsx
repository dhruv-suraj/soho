import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Journal } from "./components/Journal";
import { Newsletter } from "./components/Newsletter";
import { Philosophy } from "./components/Philosophy";
import { Projects } from "./components/Projects";
import { Services } from "./components/Services";
import { useReveal } from "./useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Philosophy />
        <Services />
        <Gallery />
        <Journal />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
