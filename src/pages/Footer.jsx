import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-10 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Branding */}
          <div>
            <h2 className="text-2xl font-bold mb-2">YourBrand</h2>
            <p className="text-sm text-gray-400">Delivering value with innovation and excellence.</p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Company</h3>
            <ul className="text-sm space-y-1 text-gray-300">
              <li><a href="/about" className="hover:text-white">About Us</a></li>
              <li><a href="/careers" className="hover:text-white">Careers</a></li>
              <li><a href="/blog" className="hover:text-white">Blog</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Support</h3>
            <ul className="text-sm space-y-1 text-gray-300">
              <li><a href="/help" className="hover:text-white">Help Center</a></li>
              <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="/status" className="hover:text-white">System Status</a></li>
            </ul>
          </div>

          {/* Newsletter & Socials */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Stay Updated</h3>
            <form className="mb-4">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-3 py-2 rounded bg-gray-800 text-sm text-white placeholder-gray-400 focus:outline-none"
              />
              <button className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded text-sm transition">
                Subscribe
              </button>
            </form>
            <div className="flex gap-4">
              <a href="#" className="hover:text-green-500"><FaFacebookF /></a>
              <a href="#" className="hover:text-green-500"><FaTwitter /></a>
              <a href="#" className="hover:text-green-500"><FaInstagram /></a>
              <a href="#" className="hover:text-green-500"><FaLinkedinIn /></a>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-800 mt-10 pt-4 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} YourBrand. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
