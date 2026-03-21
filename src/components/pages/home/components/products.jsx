import React from 'react'
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from 'react';
import product1 from '../../../../assets/images/product1.jpg';
import product2 from '../../../../assets/images/product2.jpg';
import product3 from '../../../../assets/images/product3.jpg';

const Products = () => {
    const scrollRef = useRef(null);

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = 300;
    if (direction === "left") container.scrollLeft -= scrollAmount;
    else container.scrollLeft += scrollAmount;
  };

  const products = [
    { id: 1, name: "Leather Backpack", price: "₵250", img: product1 },
    { id: 2, name: "School Bag", price: "₵180", img: product2 },
    { id: 3, name: "Laptop Sleeve", price: "₵120", img: product3 },
    { id: 4, name: "Travel Bag", price: "₵300", img: "/images/bag4.jpg" },
    { id: 5, name: "Stationery Set", price: "₵90", img: "/images/stationery1.jpg" },
    { id: 6, name: "Handbag", price: "₵210", img: "/images/handbag.jpg" },
  ];

  return (
      <section className="relative bg-[#06211E] text-white py-16 px-6 md:px-12 overflow-hidden">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-[#E8E3C6] mb-10 text-center">
        All Products
      </h2>

      {/* Left & Right Arrows */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-[#8A8B3A] text-[#06211E] p-1 rounded-full hover:bg-[#a0a14a] transition"
      >
        <ChevronLeft size={12} />
      </button>
      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-[#8A8B3A] text-[#06211E] p-1 rounded-full hover:bg-[#a0a14a] transition"
      >
        <ChevronRight size={12} />
      </button>

      {/* Scrollable Product Row */}
     <div
  ref={scrollRef}
  className="flex gap-6 overflow-x-scroll scroll-smooth pb-4 no-scrollbar"
>
  {products.map((product) => (
    <motion.div
      key={product.id}
      className="relative   min-w-[300px] shrink-0 group overflow-hidden"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="h-[300px] w-[300px] object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <motion.div
          className="absolute bottom-0 left-0 w-full bg-[#06211EB3] text-white text-center text-sm py-3 opacity-0 group-hover:opacity-100 translate-y-full group-hover:translate-y-0 transition-all duration-500"
        >
          Quick View
        </motion.div>
      </div>

      {/* Product Info */}
      <div className="flex flex-col items-center justify-center py-4">
        <h3 className="text-sm font-medium text-[#E8E3C6]">
          {product.name}
        </h3>
        <p className="text-[#8A8B3A] mb-3">{product.price}</p>

        {/* Add to Cart Button */}
        <button className="bg-white text-[#06211E] font-medium py-2 w-[90%]  hover:bg-transparent hover:text-white hover:border hover:border-white transition-all duration-300">
          Add to Cart
        </button>
      </div>
    </motion.div>
  ))}
</div>
      {/* Hide Scrollbar */}
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </section>
  )
}

export default Products