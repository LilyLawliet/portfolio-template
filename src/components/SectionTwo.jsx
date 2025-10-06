import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../assets/hero-image.png";
import Project from "../assets/Project.png";
import React from "react";

const projectCount = 6;

export default function SectionTwo() {
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  React.useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, duration: 0.8 } },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="portfolio"
      className="relative flex flex-col justify-start items-center text-center w-full min-h-screen px-8 md:px-20 pt-32 pb-32 overflow-hidden bg-black bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xl"></div>

      <motion.h2
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="text-4xl md:text-6xl font-[Playfair_Display] text-white mb-16 z-10 tracking-wide"
      >
        My Portfolio
      </motion.h2>

      <motion.div
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl"
      >
        {Array.from({ length: projectCount }).map((_, index) => (
          <motion.div
            key={index}
            variants={childVariants}
            whileHover={{ scale: 1.03 }}
            className="flex flex-col overflow-hidden shadow-md cursor-pointer border border-white/20 rounded-lg bg-white/5"
          >
            <img
              src={Project}
              alt={`Project ${index + 1}`}
              className="w-full h-72 md:h-80 object-cover transition-transform duration-300"
            />
            <button className="mt-4 mb-6 mx-6 bg-black text-white font-semibold px-6 py-2 border border-black rounded-none hover:bg-white hover:text-black transition-all duration-300">
              Demo
            </button>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
