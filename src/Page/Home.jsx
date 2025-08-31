import React from "react";
import { Link } from "react-router";
import { Calendar, DollarSign, BookOpen, FileQuestion } from "lucide-react";

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">🎓 Student Life Toolkit</h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          Manage your classes, budget, study plans, and exam prep — all in one place!
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition"
        >
          🚀 Get Started
        </Link>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-10">✨ Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Class Schedule */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <Calendar className="w-12 h-12 mx-auto text-blue-500" />
            <h3 className="text-xl font-semibold mt-4">Class Schedule</h3>
            <p className="text-gray-600 mt-2">
              Track your daily or weekly classes with ease.
            </p>
          </div>

          {/* Budget Tracker */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <DollarSign className="w-12 h-12 mx-auto text-green-500" />
            <h3 className="text-xl font-semibold mt-4">Budget Tracker</h3>
            <p className="text-gray-600 mt-2">
              Manage your income and expenses smartly.
            </p>
          </div>

          {/* Study Planner */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <BookOpen className="w-12 h-12 mx-auto text-purple-500" />
            <h3 className="text-xl font-semibold mt-4">Study Planner</h3>
            <p className="text-gray-600 mt-2">
              Organize study sessions and stay consistent.
            </p>
          </div>

          {/* Exam Q&A */}
          <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-xl transition">
            <FileQuestion className="w-12 h-12 mx-auto text-red-500" />
            <h3 className="text-xl font-semibold mt-4">Exam Q&A</h3>
            <p className="text-gray-600 mt-2">
              Save and practice important exam questions.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-indigo-50 py-16 text-center">
        <h2 className="text-2xl font-bold">Ready to make your student life easier?</h2>
        <Link
          to="/dashboard"
          className="mt-6 inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Go to Dashboard
        </Link>
      </section>
    </div>
  );
};

export default Home;
