import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import DeveloperServices from "@/components/components/DeveloperServices";
import WebDevelShowcase from "@/components/components/WebDevelShowcase";
import WaterCTAForm from "@/components/components/WaterCTAForm";
import Footer from "@/components/components/Footer";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DeveloperServices/>
        <WebDevelShowcase/>
        <WaterCTAForm/>
        <Footer/>
      </main>
    </div>
  );
}