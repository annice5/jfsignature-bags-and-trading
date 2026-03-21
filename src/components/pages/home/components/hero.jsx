import React from 'react'
import { motion } from "framer-motion";
import heroOne from '../../../../assets/images/heroOne.jpg';
import heroTwo from '../../../../assets/images/heroTwo.jpg';
import heroThree from '../../../../assets/images/heroThree.jpg';
import heroFour from '../../../../assets/images/heroFour.jpg';

const Hero = () => {
  return (
    <section className="bg-[#06211E] text-white flex flex-col items-center justify-center text-center px-4 sm:px-6 py-12 sm:py-20">

      {/* Animated Heading */}
      <motion.h1
        className="text-2xl sm:text-4xl md:text-5xl font-semibold text-[#E8E3C6] leading-tight mb-4 sm:mb-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Welcome to JF Signature <br /> Bags and Trading
      </motion.h1>

      {/* Animated Paragraph */}
      <motion.p
        className="text-gray-200 max-w-xl sm:max-w-2xl mb-6 sm:mb-8 text-xs sm:text-sm md:text-base leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
      >
        We offer quality, authentic, and affordable school bags, lunch bags, laptop
        bags, handbags, water bottles, travelling bags, shoes/slippers, and stationery.
        Explore our diverse collection and find the perfect bags and accessories for
        your everyday needs.
      </motion.p>

      {/* Animated Button */}
      <motion.button
        className="bg-[#8A8B3A] text-[#06211E] font-medium px-6 py-3 transition-all duration-300 hover:bg-transparent border hover:text-[#8A8B3A] border-[#8A8B3A]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Explore Now
      </motion.button>

      {/* Image Collage Section */}
      <motion.div
        className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10 sm:mt-16 w-full max-w-6xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8 }}
      >
        <img
          src={heroOne}
          alt="Product display 1"
          className="col-span-1 md:row-span-2 h-48 sm:h-72 md:h-[500px] w-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <img
          src={heroTwo}
          alt="Product display 2"
          className="col-span-1 h-48 sm:h-72 md:h-60 w-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <img
          src={heroFour}
          alt="Product display 4"
          className="col-span-1 md:row-span-2 h-48 sm:h-72 md:h-[500px] w-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <img
          src={heroThree}
          alt="Product display 3"
          className="col-span-1 h-48 sm:h-72 md:h-60 w-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </motion.div>
    </section>
  )
}

export default Hero