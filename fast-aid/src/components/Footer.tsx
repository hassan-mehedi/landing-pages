import React from 'react';
import { Shield, Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="text-2xl font-bold">FastAid</span>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional emergency first aid response when you need it most. 
              Licensed medical professionals available 24/7 across major metropolitan areas.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">How It Works</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Service Areas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">For Businesses</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Join Our Team</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Become a Partner</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-6">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Insurance & Billing</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Medical Disclaimer</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Emergency Contact</h3>
            <div className="space-y-4">
              <a 
                href="tel:+1-800-FASTAID"
                className="flex items-center gap-3 text-gray-300 hover:text-white transition-colors duration-200 group"
              >
                <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-700 transition-colors duration-200">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold">1-800-FASTAID</div>
                  <div className="text-sm">24/7 Emergency Line</div>
                </div>
              </a>
              
              <div className="flex items-start gap-3 text-gray-300">
                <div className="bg-gray-700 p-2 rounded-lg">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">info@fastaid.com</div>
                  <div className="text-sm">General inquiries</div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-gray-300">
                <div className="bg-gray-700 p-2 rounded-lg">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold">Nationwide Coverage</div>
                  <div className="text-sm">50+ metropolitan areas</div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-green-400">
                <div className="bg-green-600 p-2 rounded-lg">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold">Available Now</div>
                  <div className="text-sm">24/7 Operations</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="text-gray-400 text-sm">
              <p>© 2025 FastAid Emergency Medical Services. All rights reserved.</p>
              <p className="mt-1">Licensed medical professionals • Fully insured • HIPAA compliant</p>
            </div>
            <div className="md:text-right">
              <div className="bg-red-900 text-red-200 p-4 rounded-lg">
                <p className="font-bold text-center">⚠️ Life-Threatening Emergency?</p>
                <p className="text-center text-red-100">Call 911 Immediately</p>
                <p className="text-center text-sm mt-2">FastAid is for non-life-threatening medical situations</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;