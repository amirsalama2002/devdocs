import React from "react";
import { motion } from "framer-motion";
import HomePage from "./HomePage";
const Home = () => {
  return (
    <>
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white px-6 md:px-20">
      {/* Text Section */}
      <motion.div
        className="md:w-1/2 space-y-6 text-center md:text-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
          Learn <span className="text-yellow-300">Laravel</span> and{" "}
          <span className="text-cyan-200">React</span> the Easy Way 🚀
        </h1>
        <p className="text-lg text-gray-100">
          A modern interactive learning platform that helps you master each concept 
          step by step with clear, hands-on examples.
        </p>

        <div className="flex justify-center md:justify-start space-x-4">
          <button className="bg-yellow-300 text-gray-800 font-semibold px-6 py-3 rounded-full hover:bg-yellow-400 transition">
            Laravel Docs
          </button>
          <button className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition">
            React Docs
          </button>
        </div>
      </motion.div>

      {/* Illustration Section */}
      <motion.div
        className="md:w-1/2 mt-10 md:mt-0"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
          alt="Learning Illustration"
          className="w-full max-w-md mx-auto drop-shadow-2xl rounded-2xl"
        />
      </motion.div>
    </section>
      <HomePage/>
    </>
  );
};

export default Home;
