import React from 'react'
import wcaOne from '../../../../assets/images/wcaOne.jpg';
import wcaTwo from '../../../../assets/images/wcaTwo.jpg';
import wcaThree from '../../../../assets/images/wcaThree.jpg';
import wcaFour from '../../../../assets/images/wcaFour.jpg';

const WhyChooseUs = () => {
  return (
     <section className="relative bg-[#06211E] text-white py-96 overflow-hidden">
      
      {/* Top Left Image */}
      <img
        src= {wcaOne}
        alt="product"
        className="absolute top-40 left-10 w-64  rounded-md shadow-lg"
      />

      {/* Top Right Image */}
      <img
        src={wcaTwo}
        alt="product"
        className="absolute top-40 right-20 w-40 rounded-md shadow-lg"
      />

      {/* Bottom Left Image */}
      <img
        src={wcaThree}
        alt="product"
        className="absolute bottom-10 left-40 w-40 rounded-md shadow-lg"
      />

      {/* Bottom Right Image */}
      <img
        src={wcaFour}
        alt="product"
        className="absolute bottom-20 right-24 w-64 rounded-md shadow-lg"
      />

      {/* Text Content */}
      <div className="max-w-3xl mx-auto text-center px-6">
        <h2 className="text-3xl font-semibold mb-6">
          Why Choose Us
        </h2>

        <p className="text-lg leading-relaxed text-gray-200">
          At JF Signature Bags and Trading, we are committed to providing you
          with high-quality and genuine bags, accessories, and stationery.
          Our products are carefully selected for their durability,
          functionality, and style, ensuring that you get the best value for
          your purchase.
        </p>
      </div>
    </section>
  )
}

export default WhyChooseUs