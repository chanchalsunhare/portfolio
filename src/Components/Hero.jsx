import React from "react";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-black text-center relative overflow-hidden">
      {/* Background gradient circles */}
      <div className="absolute w-[600px] h-[600px] bg-gray-800 rounded-full mix-blend-overlay blur-3xl opacity-20"></div>

      {/* Text */}
      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        <span className="text-teal-400">Hey</span>{" "}
        <span className="text-white">I'm</span>
      </h1>
      <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-3">
        Chanchal Sunhare
      </h1>
      <h2 className="text-2xl md:text-3xl text-gray-400 mb-8 relative inline-block">
        React & Shopify Developer
        <span className="block w-16 h-[2px] bg-teal-400 mx-auto mt-2"></span>
      </h2>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="/resume.pdf"
          download
          className="flex items-center gap-2 bg-teal-700 text-white px-5 py-3 rounded-xl shadow-lg hover:bg-teal-600 transition"
        >
          <FaDownload /> Download Resume
        </a>

        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-lg hover:bg-gray-800 transition"
        >
          <FaGithub /> GitHub
        </a>

        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl shadow-lg hover:bg-blue-500 transition"
        >
          <FaLinkedin /> LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Hero;
