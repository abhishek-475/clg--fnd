import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* College Info */}
          <div className="col-span-1">
            <div className="flex items-center">
              <div className="h-10 w-10 bg-gradient-to-r from-primary-600 to-primary-700 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="ml-2 text-xl font-bold">EduTech College</span>
            </div>
            <p className="mt-4 text-gray-300 text-sm sm:text-sm md:text-base">
              Empowering students through quality education and innovative learning experiences. 
              Shaping future leaders since 2000.
            </p>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Courses</Link></li>
              <li><Link to="/events" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Events</Link></li>
              <li><Link to="/faculty" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Faculty</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Academic */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Academic</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Admissions</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Academic Calendar</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Library</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Research</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Campus Life</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact Info</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <MapPin size={16} className="text-primary-400 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-sm md:text-base">
                  123 College Avenue, Education City, EC 12345
                </span>
              </li>
              <li className="flex items-center">
                <Phone size={16} className="text-primary-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-sm md:text-base">(555) 123-4567</span>
              </li>
              <li className="flex items-center">
                <Mail size={16} className="text-primary-400 mr-2 flex-shrink-0" />
                <span className="text-gray-300 text-sm sm:text-sm md:text-base">info@edutech.edu</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex flex-col sm:flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-sm sm:text-sm md:text-base">
              &copy; {currentYear} EduTech College. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center sm:justify-start md:justify-end gap-4">
              <a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-300 hover:text-white text-sm sm:text-sm md:text-base transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
