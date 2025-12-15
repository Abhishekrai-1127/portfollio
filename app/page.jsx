import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import DeveloperServices from "@/components/components/DeveloperServices";
import WebDevelShowcase from "@/components/components/WebDevelShowcase";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <DeveloperServices/>
        <WebDevelShowcase/>
        <Hero />
      </main>
    </div>
  );
}