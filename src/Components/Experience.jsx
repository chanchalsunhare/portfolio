import React from "react";
import { FaCircle } from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="flex flex-col items-center justify-center py-16 px-6 bg-gray-50"
    >
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8 relative">
        Experience
        <span className="block w-16 h-[2px] bg-blue-500 mx-auto mt-2"></span>
      </h2>

      {/* Experience Card */}
      <div className="bg-cyan-400 text-gray-900 rounded-2xl shadow-lg p-8 max-w-4xl w-full">
        <h3 className="text-xl font-bold mb-1">Associate Software Engineer</h3>
        <h4 className="text-md text-gray-800 mb-1">
          Techinfini Solutions Pvt. Ltd.
        </h4>
        <p className="text-sm text-gray-700 mb-6">
          Aug 2023 – Present | Indore, India
        </p>

        <ul className="space-y-3 text-gray-800">
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Developed and customized responsive Shopify themes for live projects, including Embrace Health.
          </li>
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Integrated APIs for real-time data to improve performance and user experience.
          </li>
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Delivered tailored UI/UX solutions based on specific client requirements.
          </li>
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Ensured seamless functionality by collaborating with front-end and back-end teams.
          </li>
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Successfully launched high-quality, scalable eCommerce sites with consistent branding.
          </li>
          <li className="flex items-start gap-2">
            <FaCircle className="text-xs mt-2 text-gray-700" />
            Created a dynamic CRUD application using PHP and JavaScript, implementing core web functionalities.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Experience;

