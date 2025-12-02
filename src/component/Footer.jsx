import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaListCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Brand Section */}
                <div className="text-center md:text-left">
                    <div className="flex gap-3 items-center"><div className="text-3xl text-white flex justify-center md:justify-start text-green-700">
                        <FaListCheck />
                    </div>
                        <h2 className="text-2xl font-semibold text-white mt-1">Gud ToDo</h2></div>
                    <p className="text-sm mt-1 text-gray-400">
                        Your simple and smart task manager.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="flex flex-col md:flex-row gap-6 text-center md:text-left">
                    <Link to="/" className="hover:text-white transition">Home</Link>
                    <Link to="/about" className="hover:text-white transition">About</Link>
                    <Link to="/contact" className="hover:text-white transition">Contact</Link>
                    <Link to="/feature" className="hover:text-white transition">Feature</Link>
                </div>

                {/* Social Icons */}
                <div className="flex gap-5 text-2xl">
                    <a
                        href="https://github.com/TufailMd"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/tufailmd/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="https://www.instagram.com/mrtrucoder"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition"
                    >
                        <FaInstagram />
                    </a>
                </div>

            </div>

            {/* Bottom Copyright */}
            <div className="text-center text-gray-500 text-sm mt-6 border-t border-gray-700 pt-4">
                © {new Date().getFullYear()} Gud ToDo — All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;
// D:\Web_Dev\React\projectBeg\ToDoApp\src\component\Footer.jsx