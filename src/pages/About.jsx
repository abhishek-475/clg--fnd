import React from 'react';
import { FaBullseye, FaEye, FaUsers, FaAward } from 'react-icons/fa';

const About = () => {
  const milestones = [
    { year: '2000', event: 'College Founded', description: 'Established with a vision for quality education' },
    { year: '2005', event: 'Campus Expansion', description: 'New campus built with modern facilities' },
    { year: '2010', event: 'Research Center', description: 'Opened advanced research and innovation center' },
    { year: '2015', event: 'International Recognition', description: 'Awarded for excellence in education' },
    { year: '2020', event: 'Digital Transformation', description: 'Implemented comprehensive online learning' },
    { year: '2023', event: '25th Anniversary', description: 'Celebrating 25 years of educational excellence' },
  ];

  const values = [
    { icon: FaBullseye, title: 'Excellence', description: 'Commitment to highest standards in education and research' },
    { icon: FaEye, title: 'Innovation', description: 'Fostering creativity and cutting-edge learning approaches' },
    { icon: FaUsers, title: 'Community', description: 'Building inclusive and collaborative learning environment' },
    { icon: FaAward, title: 'Integrity', description: 'Upholding ethical standards and academic honesty' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">About EduTech College</h1>
        <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
          Pioneering education since 2000, shaping tomorrow's leaders through innovation and excellence.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6">
              To provide transformative education that empowers students with knowledge, skills, and values to succeed in their careers and make meaningful contributions to society.
            </p>
            <div className="flex items-center text-gray-600">
              <FaBullseye className="h-6 w-6 text-primary-600 mr-2" />
              <span className="font-semibold">Excellence in Education</span>
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
            <p className="text-base sm:text-lg text-gray-600 mb-6">
              To be a globally recognized institution known for innovation, research excellence, and producing leaders who drive positive change in the world.
            </p>
            <div className="flex items-center text-gray-600">
              <FaEye className="h-6 w-6 text-primary-600 mr-2" />
              <span className="font-semibold">Global Leadership</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600">The principles that guide everything we do</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4 mx-auto">
                  <Icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm sm:text-base">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600">25 years of educational excellence and innovation</p>
        </div>
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline vertical line for large screens */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary-200 h-full"></div>
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <div key={i} className="flex flex-col lg:flex-row items-center lg:items-start">
                <div className={`w-full lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8 lg:text-left'}`}>
                  <div className="bg-primary-50 p-6 rounded-xl shadow-md">
                    <div className="text-primary-600 font-bold text-lg mb-1">{m.year}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{m.event}</h3>
                    <p className="text-gray-600 text-sm sm:text-base">{m.description}</p>
                  </div>
                </div>
                <div className="lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2 lg:top-0 w-4 h-4 bg-primary-600 rounded-full border-4 border-white mt-6 lg:mt-0"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary-600 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-bold mb-2">25+</div>
            <div className="text-primary-200">Years of Excellence</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold mb-2">5000+</div>
            <div className="text-primary-200">Successful Alumni</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold mb-2">200+</div>
            <div className="text-primary-200">Expert Faculty</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-bold mb-2">50+</div>
            <div className="text-primary-200">Programs Offered</div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
