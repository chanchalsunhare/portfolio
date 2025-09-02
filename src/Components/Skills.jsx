import React from "react";
import { FaJava } from "react-icons/fa";
import {
  SiJavascript,

  SiCplusplus,
  SiShopify,
  SiPhp,
  SiReact,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiGithub,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";

const skillsData = [
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
//   { name: "Java", icon: <SiJava className="text-red-600" /> },
{ name: "Java", icon: <FaJava /> },
  { name: "C++", icon: <SiCplusplus className="text-blue-600" /> },
  { name: "Liquid", icon: <SiShopify className="text-green-500" /> },
  { name: "PHP", icon: <SiPhp className="text-indigo-600" /> },

  { name: "React", icon: <SiReact className="text-cyan-500" /> },
  { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "CSS3 / SASS", icon: <SiCss3 className="text-blue-500" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-500" /> },

  { name: "Node.js", icon: <SiNodedotjs className="text-green-600" /> },
  { name: "Express", icon: <SiExpress className="text-gray-700" /> },
  { name: "RESTful APIs", icon: <FaDatabase className="text-purple-500" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-700" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-500" /> },

  { name: "Git", icon: <SiGithub className="text-black" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-6 bg-gray-50">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10 relative">
        Technology & Tools
        <span className="block w-16 h-[2px] bg-blue-500 mx-auto mt-2"></span>
      </h2>

      {/* Skills Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
          >
            <div className="text-4xl mb-3">{skill.icon}</div>
            <p className="text-gray-700 font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
