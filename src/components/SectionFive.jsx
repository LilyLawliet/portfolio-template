import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../assets/hero-image.png";
import React from "react";

export default function SectionFive() {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      id="contact"
      className="relative flex flex-col justify-center items-center w-full min-h-screen px-8 md:px-20 py-20 bg-black bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xl"></div>

      <motion.h2
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="text-4xl md:text-6xl font-[Playfair_Display] text-white mb-16 z-10 tracking-wide text-center"
      >
        Get in Touch
      </motion.h2>

      <motion.form
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="z-10 w-full max-w-3xl flex flex-col gap-6 bg-white/5 backdrop-blur-lg border border-white/20 p-8 rounded-lg shadow-md"
      >
        <motion.input variants={childVariants} type="text" placeholder="Your Name" className="bg-black/20 text-white placeholder-white px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:ring-2 focus:ring-white transition-all" />
        <motion.input variants={childVariants} type="email" placeholder="Your Email" className="bg-black/20 text-white placeholder-white px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:ring-2 focus:ring-white transition-all" />
        <motion.textarea variants={childVariants} placeholder="Your Message" rows={5} className="bg-black/20 text-white placeholder-white px-4 py-3 rounded-none border border-white/20 focus:outline-none focus:ring-2 focus:ring-white transition-all" />
        <motion.button variants={childVariants} type="submit" className="bg-black text-white font-semibold px-8 py-3 border border-black hover:bg-white hover:text-black transition-all duration-300">
          Send Message
        </motion.button>
      </motion.form>
    </section>
  );
}
