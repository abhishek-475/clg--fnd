import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaGraduationCap, FaUsers, FaBookOpen, FaAward, FaPlay } from 'react-icons/fa';
import { IoArrowForward } from 'react-icons/io5';

const Home = () => {
  const { isAuthenticated } = useAuth();

  const stats = [
    { number: '5000+', label: 'Students', icon: FaUsers },
    { number: '200+', label: 'Faculty', icon: FaGraduationCap },
    { number: '50+', label: 'Courses', icon: FaBookOpen },
    { number: '25+', label: 'Years Experience', icon: FaAward },
  ];

  const features = [
    {
      title: 'Quality Education',
      description: 'World-class education with experienced faculty and modern curriculum designed for success.',
      icon: FaGraduationCap
    },
    {
      title: 'Modern Facilities',
      description: 'State-of-the-art labs, libraries, and sports facilities for holistic development.',
      icon: FaBookOpen
    },
    {
      title: 'Career Support',
      description: 'Dedicated placement cell with 90% placement rate in top companies worldwide.',
      icon: FaUsers
    },
    {
      title: 'Research Opportunities',
      description: 'Cutting-edge research projects and innovation centers with industry partnerships.',
      icon: FaAward
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Computer Science Graduate',
      content: 'EduTech College provided me with the skills and opportunities that launched my career at Google.',
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'Business Administration',
      content: 'The faculty mentorship and industry connections were invaluable for my entrepreneurial journey.',
      avatar: 'MC'
    },
    {
      name: 'Emily Davis',
      role: 'Engineering Alumni',
      content: 'Hands-on projects and research opportunities prepared me perfectly for my PhD studies.',
      avatar: 'ED'
    }
  ];

  return (
    <div className="animate-fade-in">

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 text-white">
        <div className="absolute inset-0 bg-black opacity-25"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 md:py-40 text-center z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              EduTech College
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-10 opacity-90 max-w-3xl mx-auto leading-relaxed">
            Shaping Future Leaders Through Innovative Education and Transformative Learning Experiences
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/courses"
              className="group bg-white text-primary-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center"
            >
              Explore Courses
              <IoArrowForward size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="group border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-all duration-300 transform hover:scale-105 flex items-center"
            >
              <FaPlay size={16} className="mr-2" />
              Watch Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 bg-white text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 mx-auto">
                    <IconComponent className="h-8 w-8 text-primary-700" />
                  </div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-700 mb-1">{stat.number}</div>
                  <div className="text-gray-700 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-700">EduTech</span>?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              We provide an exceptional learning environment that nurtures innovation, critical thinking, and personal growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-primary-50 p-6 sm:p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center">
                  <IconComponent className="text-primary-700 text-4xl sm:text-5xl mb-4 mx-auto" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm sm:text-base">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Students Say</h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from our successful alumni about their EduTech experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary-100 rounded-full flex items-center justify-center mr-4 text-primary-700 font-semibold text-lg sm:text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-primary-700 text-sm sm:text-base">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic text-sm sm:text-base">&quot;{testimonial.content}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-700 to-primary-800 text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-base sm:text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of successful alumni who started their careers at EduTech College. Your future begins here.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="bg-white text-primary-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto text-center"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="bg-white text-primary-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto text-center"
                >
                  Apply Now
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold hover:bg-white hover:text-primary-700 transition-colors shadow-md hover:shadow-lg w-full sm:w-auto text-center"
                >
                  Request Info
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
