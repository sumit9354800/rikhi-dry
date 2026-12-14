import Intro from "../components/Intro";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Collection, { Marquee } from "../components/Collection";
import Shop from "../components/Shop";
import Gifting from "../components/Gifting";
import Why from "../components/Why";
import Enquiry from "../components/Enquiry";
import { About, Gallery, Reviews } from "../components/Story";
import Visit from "../components/Visit";
import Footer from "../components/Footer";
import { CartDrawer, FloatingActions } from "../components/Cart";

export default function Home() {
  return (
    <>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Collection />
        <Shop />
        <Gifting />
        <Why />
        <Enquiry />
        <About />
        <Reviews />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <CartDrawer />
      <FloatingActions />
    </>
  );
}
