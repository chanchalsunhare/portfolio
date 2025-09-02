import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaCodeBranch } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 text-center py-8 mt-10 border-t border-gray-200">
      {/* Social Icons */}
      <div className="flex justify-center space-x-6 mb-4">
        <a
          href="https://github.com/chanchalsunhare"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-2xl transition duration-300"
        >
          <FaGithub />
        </a>
        <a
          href="www.linkedin.com/in/chanchal-sunhare"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-2xl transition duration-300"
        >
          <FaLinkedin />
        </a>
        <a
          href="mailto:chanchal01sunhare@gmail.com"
          className="text-blue-600 hover:text-blue-800 text-2xl transition duration-300"
        >
          <FaEnvelope />
        </a>
        
      </div>

      {/* Divider */}
      <hr className="border-gray-300 max-w-2xl mx-auto mb-4" />

      {/* Copyright */}
      <p className="text-gray-600 text-sm">
        Made With <span className="text-red-500"></span> by{" "}
        <span className="font-semibold">Chanchal Sunhare</span>
      </p>
    </footer>
  );
};

export default Footer;
