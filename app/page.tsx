import Animator from "@/components/Animator";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Planner from "@/components/Planner";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Animator />
      <Nav />
      <main>
        <Hero />
        <Metrics />
        <Services />
        <About />
        <Testimonials />
        <Planner />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
