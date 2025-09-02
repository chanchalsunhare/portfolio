import React from "react";
import { FaHeartbeat, FaUtensils, FaUser } from "react-icons/fa";

const projects = [
  {
    title: "Embrace Health",
    description:
      "Built the Embrace Health website from scratch, handling both front-end and back-end development. Designed and developed a responsive UI for a seamless user experience across devices. Implemented custom backend APIs to manage dynamic content and user interactions. Integrated frontend with backend services for smooth data flow and real-time updates. Ensured full functionality, performance optimization, and clean code structure throughout the project.",
    icon: <FaHeartbeat className="text-pink-500 text-4xl" />,
  },
  {
    title: "Zomato Clone",
    description:
      "Developed a Zomato clone using React and Node.js, focusing on a responsive design and user-friendly interface.",
    icon: <FaUtensils className="text-orange-500 text-4xl" />,
  },
  {
    title: "Portfolio",
    description:
      "Designed and developed my personal portfolio using React and TailwindCSS to showcase my skills, projects, and experience.",
    icon: <FaUser className="text-blue-500 text-4xl" />,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300"
            >
              <div className="flex justify-center mb-4">{project.icon}</div>
              <h3 className="text-xl font-semibold text-center mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 text-sm text-center">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
