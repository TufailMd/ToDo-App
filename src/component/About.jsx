import React from "react";
import { FaListCheck } from "react-icons/fa6";

function About() {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200">
      <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-6">
        About <span className="text-green-700">Gud ToDo</span>
      </h1>

      <p className="text-lg text-gray-600 leading-relaxed text-center mb-6">
        Gud ToDo is a clean, simple, and powerful task manager created to help
        you stay productive, organized, and ahead of your daily goals.  
        Our mission is to make task management effortless and enjoyable.
      </p>

      <div className="flex justify-center my-6">
        <div className="p-6 rounded-xl bg-green-100 border border-green-300 shadow">
          <FaListCheck className="text-5xl text-green-700" />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Why Gud ToDo?</h2>
      <ul className="list-disc list-inside text-gray-700 leading-relaxed text-lg">
        <li>Minimal & clean design</li>
        <li>Fast and responsive</li>
        <li>Smart task categorization</li>
        <li>Easy editing and deleting</li>
        <li>Built with modern technologies</li>
      </ul>

      <p className="text-center text-gray-600 mt-6">
        Crafted with ❤️ by <span className="font-semibold">Tufail</span>.
      </p>
    </div>
  );
}

export default About;
