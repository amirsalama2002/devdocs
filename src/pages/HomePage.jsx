import React from "react";
import { BookOpen, Code, Database, Shield, Rocket, Settings } from "lucide-react";

const HomePage = () => {
  const cards = [
    { title: "Getting Started", desc: "Learn Laravel basics from installation to routing.", icon: <BookOpen size={24} />, link: "/getting-started" },
    { title: "Authentication", desc: "User login, registration, and security guide.", icon: <Shield size={24} />, link: "/authentication" },
    { title: "Database & Eloquent", desc: "Master database operations and ORM features.", icon: <Database size={24} />, link: "/database-eloquent" },
    { title: "Routing & Middleware", desc: "Handle routes and middleware effectively.", icon: <Settings size={24} />, link: "/routing-middleware" },
    { title: "Controllers & Views", desc: "Manage controllers and Blade templates.", icon: <Code size={24} />, link: "/controllers-views" },
    { title: "Deployment", desc: "Deploy your Laravel project easily.", icon: <Rocket size={24} />, link: "/deployment" },
  ];

  return (
    <div className="flex flex-col min-h-screen w-full bg-gradient-to-br from-slate-900 via-gray-900 to-gray-800 text-gray-100">

      {/* Header */}
      <header className="w-full p-6 bg-gray-900 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Laravel Docs</h1>
        {/* <nav>
          <ul className="flex gap-4 text-gray-300">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Tutorials</li>
            <li className="hover:text-white cursor-pointer">API</li>
            <li className="hover:text-white cursor-pointer">About</li>
          </ul>
        </nav> */}
      </header>

      {/* Cards Section */}
      <section className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
        {cards.map((card, index) => (
          <a
            key={index}
            href={card.link}
            className="bg-gray-800 p-6 rounded-lg shadow hover:shadow-2xl transform hover:scale-105 transition duration-300 flex flex-col gap-4"
          >
            <div className="text-indigo-400 hover:text-indigo-300 transition duration-300">{card.icon}</div>
            <h2 className="text-xl font-semibold">{card.title}</h2>
            <p className="text-gray-300">{card.desc}</p>
          </a>
        ))}
      </section>

      {/* Footer */}
      <footer className="w-full p-4 bg-gray-900 text-gray-400 text-center">
        © 2025 Laravel Docs. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
