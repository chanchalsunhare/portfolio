import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="flex flex-col items-center justify-center py-16 px-6 bg-white"
    >
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-800 mb-8 relative">
        Education
        <span className="block w-16 h-[2px] bg-blue-500 mx-auto mt-2"></span>
      </h2>

      <div className="max-w-4xl w-full space-y-6">
        {/* B.Tech */}
        <div className="bg-white shadow-md rounded-2xl p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
              B.Tech in Civil
            </h3>
            <p className="text-gray-600">
              Indore Institute of Science and Technology
            </p>
            <p className="text-sm text-gray-500">
              Aug 2019 – May 2023 | Indore, India
            </p>
          </div>
          <span className="bg-cyan-500 text-white font-semibold px-4 py-1 rounded-full shadow">
            CGPA: 8.5
          </span>
        </div>
           <div className="bg-white shadow-md rounded-2xl p-6 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-gray-800">
             High School (Mathematics)
            </h3>
            <p className="text-gray-600">Bal public High School</p>
            <p className="text-sm text-gray-500">
              2018 - 2019
            </p>
          </div>
          <span className="bg-cyan-500 text-white font-semibold px-4 py-1 rounded-full shadow">
            75%
          </span>
        </div>
      </div>
    </section>
  );
};

export default Education;
