import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-lg font-bold mb-1">Raavan</h3>
          <p className="text-white/40 text-sm">
            Designed & Built by Raavan. Powered by modern web tech.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="text-white/60 hover:text-white transition-colors">
            <FaGithub size={20} />
          </a>
          <a href="#" className="text-white/60 hover:text-white transition-colors">
            <FaLinkedin size={20} />
          </a>
          <a href="#" className="text-white/60 hover:text-white transition-colors">
            <FaTwitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
};
