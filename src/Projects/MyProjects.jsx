import React from "react";
import {
  ExternalLink,
  Github,
  Sparkles,
  Link as LinkIcon,
  Brain,
  DollarSign,
  Video,
  FileText,
} from "lucide-react";

const MyProjects = () => {
  const projects = [
    {
      id: 1,
      title: "Adey Abeba",
      subtitle: "Ecommerce website",
      description:
        "A modern e-commerce platform with user authentication, product management, and payment integration.",
      icon: "/adeyAbeba.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      features: ["User Auth", "Product Management", "Payment Integration"],
      website: "https://notes-frontend-alpha-beryl.vercel.app",
      github: "https://github.com/Aadarsh-max/QuickScribe",
    },
    {
      id: 2,
      title: "Car Rental",
      subtitle: "Car Rental website",
      description:
        " A car rental platform with booking system, user reviews, and admin dashboard.",
      icon: "/car rental.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: ["React", "Mongrodb", "Google-Auth", "Node.js"],
      features: ["Car Listings", "Booking System", "User Reviews", "Admin Dashboard"],
      website: "https://car-rental-iota-ten.vercel.app",
      github: "https://github.com/Getasew12-hub/Car-rental",
    },
    {
      id: 3,
      title: "Chatty App",
      subtitle: "Real-time Chat Application",
      description:
        "Chatty App is a real-time chat application that allows users to communicate instantly through text messages",
      icon: "/chatty.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: ["React", "Node.js", "Socket.io", "Express.js","PostgreSQL"],
      features: ["Real-time Messaging", "User Authentication", "Online Status"],
      website: "https://prepmate-ai-nine.vercel.app",
      github: "https://github.com/Aadarsh-max/PrepMateAI",
    },
    {
      id: 4,
      title: "Family Garage",
      subtitle: "Grage Service Website",
      description:
        " A comprehensive garage service platform with Addimin Dashboard, appointment scheduling and giving the job to the mechanic .",
      icon: "/familygarage.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: ["React", "Node.js", "Charts", "MongoDB"],
      features: ["Appointment Scheduling", "Mechanic Assignment", "Service History", "Admin Dashboard","Charts"],
      website: "https://familygarage.vercel.app",
      github: "https://github.com/Getasew12-hub/Garage_app",
    },
    {
      id: 5,
      title: "Netflix Clone",
      subtitle: "Netflix Movie App",
      description:
        " A Netflix clone that streams movies and TV shows with user authentication and search functionality.",
      icon: "/netflix.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: [ "React", "TMDB API", "PostgreSQL", "Node.js"],
      features: ["User Auth", "Movie Streaming","Search Functionality"," Responsive Design"],
      website: "https://streamify-app-47nz.onrender.com",
      github: "https://github.com/Aadarsh-max/Streamify",
    },
    {
      id: 6,
      title: "Dating App",
      subtitle: "Dating web application",
      description:
        " A dating application with user profiles, matching algorithm, and chat functionality.",
      icon: "/dating.png",
      gradient: "from-blue-600 via-purple-600 to-blue-800",
      tags: ["React", "Node.js", "MongoDB", "Socket.io"],
      features: ["User Profiles", "Matching Algorithm", "Chat Functionality","Swipe Feature"],
      website: "https://resume-three-cyan.vercel.app",
      github: "https://github.com/Aadarsh-max/Resume-Builder",
    },
  ];

  return (
    <section id="projects" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-20 px-4 sm:px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
              My Projects
            </h2>
          </div>
          <p className="text-base sm:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            A collection of innovative applications and platforms I've built,
            showcasing modern web technologies and user-centric design
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative bg-white/70 backdrop-blur-md rounded-2xl border border-blue-200 overflow-hidden shadow-md transition-all duration-500 hover:scale-105 pt-10"
            >
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5`}
              />

              {/* Action Buttons (Always Visible) */}
              <div className="absolute top-4 right-4 z-10">
                <div className="flex gap-2">
                  {project.website && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-purple-600/10 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="relative p-6 sm:p-8">
                {/* Icon */}
                <div
                  className={`relative w-full h-full mb-4 flex overflow-hidden items-center justify-center rounded-md    shadow-md group`}
                >
                  <img src={project.icon} alt="" />
                   <p className=" leading-relaxed text-sm sm:text-base absolute inset-x-0 bottom-0 bg-black/30 p-2 mt-2 text-white h-3/4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 overflow-hidden">
                    {project.description}
                  </p>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm font-medium text-blue-600 mb-3">
                      {project.subtitle}
                    </p>
                  </div>

                 

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs font-medium bg-white/70 text-gray-800 rounded-full border border-blue-200"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="pt-4 border-t border-blue-200">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className={`px-2 py-1 text-xs font-medium rounded bg-gradient-to-r ${project.gradient} text-white`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Glow */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r ${project.gradient}`}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 px-4">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 px-6 sm:px-8 py-4 bg-white/70 backdrop-blur-md rounded-full border border-blue-200">
            <span className="text-gray-800 text-sm sm:text-base">
              Want to see more of my work?
            </span>
            <a
              href="https://github.com/Getasew12-hub"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-medium hover:from-blue-500 hover:to-purple-500 transition-all duration-300 hover:scale-105 max-sm:text-sm"
            >
              View GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
