import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchForm from "../components/SearchForm";
import Destinations from "../components/Destinations";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchForm />
      <Destinations />
      <Features />
      <Testimonials />
      <Footer />
    </>
  );
}

export default Home;