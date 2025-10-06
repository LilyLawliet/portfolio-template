import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../assets/hero-image.png";
import React from "react";

export default function HeroSection() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  const scrollToPortfolio = () => {
    const section = document.getElementById("portfolio");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Animate on scroll
  React.useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0 });
    } else {
      controls.start({ opacity: 0, y: 50 });
    }
  }, [controls, inView]);

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center text-center h-screen px-8 md:px-20 overflow-hidden bg-black bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xl"></div>

      <div className="absolute -top-32 -right-32 w-96 h-96 bg-pink-200 opacity-20 filter blur-3xl animate-blob-slow"></div>
      <div className="absolute -bottom-32 -left-28 w-80 h-80 bg-pink-100 opacity-15 filter blur-2xl animate-blob-slower"></div>

      <motion.div
        ref={ref}
        animate={controls}
        initial={{ opacity: 0, y: 50 }}
        transition={{ duration: 1 }}
        className="z-10 flex flex-col items-center"
      >
        <h1 className="text-5xl md:text-7xl text-white leading-tight max-w-xl mb-6 font-[Playfair_Display]">
          Elevate Your Digital Presence.
        </h1>
        <p className="text-white text-lg md:text-xl max-w-lg mb-8 font-[Inter]">
          Showcase your creativity, projects, and personal brand with a portfolio that exudes elegance, sophistication, and the allure of premium design.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToPortfolio}
          className="bg-black text-white font-semibold px-8 py-3 shadow-lg hover:bg-white hover:text-black border border-black transition-all duration-300"
        >
          View Portfolio
        </motion.button>
      </motion.div>
    </section>
  );
}
