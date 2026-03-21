import React from "react";
import dsOne from "../../../../assets/images/dsOne.jpg";
import dsTwo from "../../../../assets/images/dsTwo.jpg";
import dsThree from "../../../../assets/images/dsThree.jpg";

const DiverseSelection = () => {
  return (
    <section className="bg-[#7E8650] py-28">
      <div className="max-w-7xl mx-auto px-6 text-[#0b2e2e]">

        {/* Title */}
        <h2 className="text-2xl font-medium mb-20">
          Explore Our Diverse Selection
        </h2>

        {/* ROW 1 */}
        <div className="flex justify-between items-start mb-20">
          <div className="w-1/2 pr-10">
            <h3 className="text-xl font-medium mb-4">School Bags</h3>
            <p className="leading-relaxed">
              Find the perfect school bag that combines style, comfort, and
              functionality. Our school bags are designed to withstand everyday
              use and provide ample storage for books, stationery, and
              electronic devices.
            </p>
          </div>

          <img
            src={dsOne}
            alt="School Bags"
            className="w-80 h-64 object-cover"
          />
        </div>

        {/* ROW 2 */}
        <div className="flex justify-between items-start mb-20">
          <div className="w-1/2 pr-10">
            <h3 className="text-xl font-medium mb-4">Lunch Bags</h3>
            <p className="leading-relaxed">
              Keep your meals fresh and organized with our range of stylish and
              practical lunch bags. Whether for work, school, or travel, our
              lunch bags are a convenient and reliable choice for carrying your
              meals.
            </p>
          </div>

          <img
            src={dsTwo}
            alt="Lunch Bags"
            className="w-80 h-64 object-cover"
          />
        </div>

        {/* ROW 3 */}
        <div className="flex justify-between items-start">
          <div className="w-1/2 pr-10">
            <h3 className="text-xl font-medium mb-4">Laptop Bags</h3>
            <p className="leading-relaxed">
              Protect your laptop in style with our durable and fashionable
              laptop bags. Designed for security and comfort, our laptop bags
              offer the perfect blend of protection and aesthetics for your
              valuable device.
            </p>
          </div>

          <img
            src={dsThree}
            alt="Laptop Bags"
            className="w-80 h-64 object-cover"
          />
        </div>

      </div>
    </section>
  );
};

export default DiverseSelection;