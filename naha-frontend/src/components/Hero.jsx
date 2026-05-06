import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Github, Linkedin, Shield, TrendingUp, Users } from "lucide-react";

const Hero = () => {
  return (
    <div className="overflow-auto">
      <motion.section
        className="min-h-[calc(100vh-65px)] flex flex-col items-center justify-center text-center px-6 md:px-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <motion.div
          className="relative z-10 max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Save Smarter.
            <br />
            <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
              Grow Together.
            </span>
          </h1>
          <p className="text-lg md:text-xl mt-6 max-w-2xl mx-auto text-blue-100 leading-relaxed">
            NaHa simplifies financial collaboration between partners with secure
            transactions, smart AI insights, and transparent money management.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              to="/register"
              className="px-8 py-3.5 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg shadow-black/10"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200"
            >
              Sign In
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 max-w-3xl w-full"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <Shield className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
            <h3 className="font-semibold text-white">Secure</h3>
            <p className="text-sm text-blue-200 mt-1">JWT auth & encrypted transactions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <Users className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
            <h3 className="font-semibold text-white">Collaborative</h3>
            <p className="text-sm text-blue-200 mt-1">Partner-based wallet management</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/10">
            <TrendingUp className="w-8 h-8 text-blue-200 mb-3 mx-auto" />
            <h3 className="font-semibold text-white">AI-Powered</h3>
            <p className="text-sm text-blue-200 mt-1">Smart financial insights & advice</p>
          </div>
        </motion.div>

        <footer className="absolute bottom-6 w-full text-center z-10">
          <div className="flex justify-center items-center space-x-5 mb-3">
            <a
              href="https://github.com/MANOJ-BHAMARADDI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/manoj-bhamaraddi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={22} />
            </a>
          </div>
          <p className="text-sm text-white/40">Created by Manoj Bhamaraddi</p>
        </footer>
      </motion.section>
    </div>
  );
};

export default Hero;
