import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import heroImage from "../assets/hero-image.png";
import React from "react";
import { Code, PenTool, Monitor, Smartphone, ShoppingCart, BarChart2 } from "lucide-react";

const services = [
  { icon: <Code size={32} />, title: "Web Development", description: "Building sleek, performant, and elegant websites tailored for your brand." },
  { icon: <PenTool size={32} />, title: "UI/UX Design", description: "Designing intuitive interfaces with a luxury SaaS aesthetic." },
  { icon: <Monitor size={32} />, title: "Brand Strategy", description: "Crafting premium brand identities that resonate and convert." },
  { icon: <Smartphone size={32} />, title: "Mobile Apps", description: "Creating seamless, beautiful mobile experiences for iOS and Android." },
  { icon: <ShoppingCart size={32} />, title: "E-commerce Solutions", description: "Developing luxury online stores optimized for conversions and elegance." },
  { icon: <BarChart2 size={32} />, title: "Analytics & Insights", description: "Providing actionable insights to grow your brand and audience." },
];

export default function SectionFour() {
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
      id="services"
      className="relative flex flex-col justify-start items-center w-full min-h-screen px-8 md:px-20 pt-32 pb-32 bg-black bg-cover bg-center overflow-hidden"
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
        Our Services
      </motion.h2>

      <motion.div
        ref={ref}
        variants={variants}
        initial="hidden"
        animate={controls}
        className="z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-6xl"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={childVariants}
            whileHover={{ scale: 1.03, y: -5 }}
            transition={{ type: "spring", stiffness: 120, damping: 12 }}
            className="flex flex-col items-center text-center p-8 bg-white/5 border border-white/20 rounded-lg shadow-md cursor-pointer"
          >
            <div className="text-white mb-4">{service.icon}</div>
            <h3 className="text-xl md:text-2xl font-[Playfair_Display] text-white mb-2">{service.title}</h3>
            <p className="text-white/80 text-base md:text-lg leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
