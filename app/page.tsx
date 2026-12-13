
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import Benefits from "@/components/Benefits/Benefits";
import ProductCatalog from "@/components/ProductCatalog/ProductCatalog";
import ProductDetails from "@/components/ProductDetails/ProductDetails";
import Exercises from "@/components/Exercises/Exercises";
import Gift from "@/components/Gift/Gift";
import Reviews from "@/components/Reviews/Reviews";
import FAQ from "@/components/FAQ/FAQ";
import ContactForm from "@/components/ContactForm/ContactForm";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Benefits />
        <ProductDetails />
        <ProductCatalog />
        <Exercises />
        <Gift />
        <Reviews />
        <FAQ />
        <ContactForm />
      </main>
    </>
  );
}
