import Hero from "../components/Hero";
import FeatureSection from "../components/FeatureSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureSection text="Blinds Collection" className="feature1" />
      <FeatureSection text="Curtains & Drapes" className="feature2" />
      <FeatureSection text="Smart Shades" className="feature3" />
      <Footer />
    </>
  );
}
