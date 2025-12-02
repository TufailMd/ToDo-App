import React from "react";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <div className="max-w-3xl mx-auto p-8 bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-gray-200">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-6">
        Contact <span className="text-green-700">Us</span>
      </h1>

      <p className="text-lg text-gray-600 text-center mb-8 leading-relaxed">
        Have a question, feedback, or suggestion?  
        We're always happy to hear from you!
      </p>

      {/* Email Card */}
      <div className="p-6 rounded-xl bg-indigo-100 border border-indigo-300 shadow text-center mb-8">
        <FaEnvelope className="text-4xl text-indigo-600 mx-auto mb-3" />
        <p className="text-lg text-gray-800 font-medium">
          contact@gudtodo.app
        </p>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-8 text-3xl">
        <a
          href="https://github.com/TufailMd"
          target="_blank"
          className="hover:text-black transition"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/tufailmd/"
          target="_blank"
          className="hover:text-blue-600 transition"
        >
          <FaLinkedin />
        </a>

        <a
          href="https://instagram.com/mrtrucoder"
          target="_blank"
          className="hover:text-pink-600 transition"
        >
          <FaInstagram />
        </a>
      </div>

      <p className="text-center text-gray-500 text-sm mt-6">
        We aim to respond within 24 hours.
      </p>
    </div>
  );
}

export default Contact;
