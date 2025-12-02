import React from "react";
import { FaPlusCircle, FaEdit, FaTrash, FaEye } from "react-icons/fa";

function Features() {
  const features = [
    {
      title: "Add Tasks",
      desc: "Quickly add tasks with deadline, priority & description.",
      icon: <FaPlusCircle className="text-4xl text-indigo-600" />,
    },
    {
      title: "View Tasks",
      desc: "See all your tasks in a clean dashboard-style card layout.",
      icon: <FaEye className="text-4xl text-green-600" />,
    },
    {
      title: "Edit Tasks",
      desc: "Modify any task with a single click — update anytime.",
      icon: <FaEdit className="text-4xl text-orange-600" />,
    },
    {
      title: "Delete Tasks",
      desc: "Remove tasks permanently when no longer needed.",
      icon: <FaTrash className="text-4xl text-red-600" />,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
        App <span className="text-green-700">Features</span>
      </h1>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-6 bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl text-center hover:-translate-y-2 hover:shadow-2xl transition-all"
          >
            <div className="mb-4 flex justify-center">{f.icon}</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
              {f.title}
            </h2>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;
