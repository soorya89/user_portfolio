import React from "react";
import {FaRocket} from "react-icons/fa";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Welcome to Your Dashboard
          </h1>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-purple-100/50 rounded-3xl blur-3xl"></div>
          <div className="relative">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 mb-8">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mr-4">
                  <FaRocket className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Getting Started
                </h2>
              </div>

              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                This is your personal dashboard where you can manage your
                profile, view settings, and navigate through different sections
                of the application.
              </p>

              <p className="text-gray-600 text-lg leading-relaxed">
                Use the navigation menu to explore different pages and features
                available in this dashboard.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
