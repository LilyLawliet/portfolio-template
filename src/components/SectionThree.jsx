import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import sideImage from "../assets/about-image.jpg";
import heroImage from "../assets/hero-image.png";
import React from "react";

export default function SectionThree() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  React.useEffect(() => {
    if (inView) controls.start("visible");
    else controls.start("hidden");
  }, [controls, inView]);

  const variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, duration: 0.8 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="about"
      className="relative flex flex-col md:flex-row justify-center items-center w-full min-h-screen px-8 md:px-20 py-20 bg-black bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xl"></div>

      <motion.div
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="z-10 flex flex-col md:flex-row items-center max-w-6xl w-full gap-12"
      >
        <motion.div variants={childVariants} className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-6xl font-[Playfair_Display] text-white mb-6">About Me</h2>
          <p className="text-white text-lg md:text-xl mb-8 font-[Inter] leading-relaxed">
            I craft premium digital experiences and portfolios that showcase your creativity with sophistication. Every project is designed to feel luxurious, elegant, and unforgettable.
          </p>
          <button className="bg-black text-white font-semibold px-8 py-3 border border-black hover:bg-white hover:text-black transition-all duration-300">
            Learn More
          </button>
        </motion.div>

        <motion.div
          variants={childVariants}
          whileHover={{ y: -10, scale: 1.05 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className="flex-1 flex justify-center md:justify-end"
        >
          <img
            src={sideImage}
            alt="About"
            className="w-72 md:w-96 h-auto object-cover rounded-lg shadow-lg"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
