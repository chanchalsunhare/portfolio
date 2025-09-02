import React from "react";
import { FaRocket } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="flex flex-col items-center justify-center py-16 px-6 bg-white"
    >
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-4 relative">
        About
        <span className="block w-12 h-[2px] bg-blue-500 mx-auto mt-2"></span>
      </h2>

      {/* About Content */}
      <div className="max-w-3xl text-center">
        <h3 className="text-xl font-bold text-blue-600 flex items-center justify-center gap-2 mb-6">
          <FaRocket className="text-pink-500" /> A Bit About Me
        </h3>

        <p className="text-gray-600 text-lg leading-relaxed mb-4">
          I'm a{" "}
          <span className="font-semibold text-gray-800">
            Shopify and React developer
          </span>{" "}
          with experience building fast, responsive e-commerce sites and web
          apps. I specialize in{" "}
          <span className="font-semibold text-gray-800">
            clean, user-friendly interfaces
          </span>{" "}
          using React, HTML, CSS, and JavaScript.
        </p>

        <p className="text-gray-600 text-lg leading-relaxed mb-4">
          On the Shopify side, I focus on{" "}
          <span className="font-semibold text-gray-800">
            theme customization, app integration, and performance optimization
          </span>
          . I also have experience with{" "}
          <span className="font-semibold text-gray-800">Java</span> for backend
          tasks like{" "}
          <span className="font-semibold text-gray-800">
            API integration and data handling
          </span>
          .
        </p>

        <p className="text-gray-600 text-lg leading-relaxed">
          I’m passionate about{" "}
          <span className="font-semibold text-gray-800">clean, scalable code</span>{" "}
          and creating{" "}
          <span className="text-green-600 font-medium">
            smooth user experiences
          </span>
          .{" "}
          <span role="img" aria-label="sparkles">
            ✨
          </span>
        </p>
      </div>
    </section>
  );
};

export default About;
