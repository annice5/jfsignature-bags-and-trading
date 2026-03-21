import React from 'react';
import { useState } from "react";

const ContactUs = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    message: "",
    countryCode: "+233",
  });

  const countries = [
    { code: "+233", flag: "🇬🇭", name: "GH" },
    { code: "+1",   flag: "🇺🇸", name: "US" },
    { code: "+44",  flag: "🇬🇧", name: "GB" },
    { code: "+234", flag: "🇳🇬", name: "NG" },
    { code: "+27",  flag: "🇿🇦", name: "ZA" },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent!");
  };

  const lat = 5.6698;
  const lng = -0.0166;
  const mapSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

  return (
    <div style={{ backgroundColor: "#06211E" }} className="p-6">
      <section className="flex min-h-screen w-full font-sans rounded-lg overflow-hidden" style={{ filter: "brightness(0.85)", backgroundColor: "#06211E" }}>
        {/* Left: Map */}
        <div className="hidden md:block w-1/2 relative overflow-hidden">
          <iframe
            src={mapSrc}
            title="Community 2, Tema"
            width="100%"
            height="100%"
            style={{ border: 0, position: "absolute", inset: 0, width: "100%", height: "100%", filter: "grayscale(30%) contrast(1.05)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          {/* Dark overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundColor: "rgba(0, 0, 0, 0.35)" }}
          />
        </div>

        {/* Right: Form */}
        <div
          className="flex-1 flex items-center justify-start px-10 md:px-16 py-16"
          style={{ backgroundColor: "#06211E" }}
        >
          <div className="w-full max-w-lg">
            {/* Heading */}
            <h2
              className="text-3xl md:text-4xl mb-6 tracking-wide"
              style={{
                fontFamily: "'Georgia', 'Times New Roman', serif",
                color: "#f0ede4",
                fontWeight: 400,
              }}
            >
              Get in Touch
            </h2>

            {/* Sub-copy */}
            <p
              className="text-sm leading-relaxed mb-10"
              style={{ color: "#c8c4b8", fontFamily: "'Georgia', serif" }}
            >
              Have a question or need assistance? Contact us for any inquiries
              about our products, orders, or general assistance. We are here to
              ensure your shopping experience with us is seamless and satisfying.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* First name */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2"
                  style={{ color: "#c8c4b8", fontFamily: "'Georgia', serif" }}
                >
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b outline-none pb-2 text-sm"
                  style={{
                    borderColor: "#5a7a6e",
                    color: "#f0ede4",
                    fontFamily: "'Georgia', serif",
                  }}
                />
              </div>

              {/* Last name */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2"
                  style={{ color: "#c8c4b8", fontFamily: "'Georgia', serif" }}
                >
                  Last name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  className="w-full bg-transparent border-0 border-b outline-none pb-2 text-sm"
                  style={{
                    borderColor: "#5a7a6e",
                    color: "#f0ede4",
                    fontFamily: "'Georgia', serif",
                  }}
                />
              </div>

              {/* Contact / Phone */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2"
                  style={{ color: "#c8c4b8", fontFamily: "'Georgia', serif" }}
                >
                  Contact
                </label>
                <div className="flex items-end gap-3 border-b pb-2" style={{ borderColor: "#5a7a6e" }}>
                  <div className="relative">
                    <select
                      name="countryCode"
                      value={form.countryCode}
                      onChange={handleChange}
                      className="appearance-none bg-transparent text-sm pr-5 outline-none cursor-pointer"
                      style={{ color: "#f0ede4", fontFamily: "'Georgia', serif" }}
                    >
                      {countries.map((c) => (
                        <option
                          key={c.code}
                          value={c.code}
                          style={{ background: "#0d2e27" }}
                        >
                          {c.flag} {c.code}
                        </option>
                      ))}
                    </select>
                    <span
                      className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-xs"
                      style={{ color: "#c8c4b8" }}
                    >
                      ▾
                    </span>
                  </div>

                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone number"
                    className="flex-1 bg-transparent border-0 outline-none text-sm"
                    style={{
                      color: "#f0ede4",
                      fontFamily: "'Georgia', serif",
                    }}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  className="block text-xs tracking-widest uppercase mb-2"
                  style={{ color: "#c8c4b8", fontFamily: "'Georgia', serif" }}
                >
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-transparent border-0 border-b outline-none resize-none pb-2 text-sm"
                  style={{
                    borderColor: "#5a7a6e",
                    color: "#f0ede4",
                    fontFamily: "'Georgia', serif",
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 text-sm tracking-widest uppercase transition-opacity hover:opacity-80"
                style={{
                  backgroundColor: "#f5f0e1",
                  color: "#1a3a2e",
                  fontFamily: "'Georgia', serif",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;