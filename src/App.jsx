import Navbar from "./components/Navbar.jsx";
import HeroSection from "./components/HeroSection.jsx";
import SectionTwo from "./components/SectionTwo.jsx";
import SectionThree from "./components/SectionThree.jsx";
import SectionFour from "./components/SectionFour.jsx";
import SectionFive from "./components/SectionFive.jsx";

export default function App() {
  return (
    <div className="relative font-sans overflow-x-hidden bg-pink-50 min-h-screen">
      <Navbar />
      <HeroSection />
      <SectionTwo />
      <SectionThree />
      <SectionFour />
      <SectionFive />
    </div>
  );
}
