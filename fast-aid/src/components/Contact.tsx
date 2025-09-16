import React, { useState } from 'react';
import { Phone, MessageSquare, Smartphone, Mail, Clock, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    urgency: 'non-urgent',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-16 bg-gray-50" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get Help Now
          </h2>
          <p className="text-xl text-gray-600">
            Multiple ways to connect with our emergency response team
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Emergency Contact Methods */}
          <div className="space-y-8">
            <div className="bg-red-600 p-6 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <AlertCircle className="h-6 w-6" />
                Emergency Situations
              </h3>
              <div className="space-y-4">
                <a 
                  href="tel:+1-800-FASTAID"
                  className="bg-white hover:bg-gray-100 text-red-600 p-4 rounded-lg font-bold text-lg transition-colors duration-200 flex items-center gap-3 group"
                >
                  <Phone className="h-6 w-6 group-hover:scale-110 transition-transform duration-200" />
                  <div>
                    <div>Call: 1-800-FASTAID</div>
                    <div className="text-sm font-normal">24/7 Emergency Dispatch</div>
                  </div>
                </a>
                <div className="bg-red-700/50 p-4 rounded-lg">
                  <p className="font-semibold mb-2">When you call, have ready:</p>
                  <ul className="text-sm text-red-100 space-y-1">
                    <li>• Your exact location/address</li>
                    <li>• Nature of injury or medical issue</li>
                    <li>• Patient's age and consciousness level</li>
                    <li>• Any allergies or medications</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-blue-600 p-6 rounded-xl text-white text-center">
                <Smartphone className="h-12 w-12 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Mobile App</h4>
                <p className="mb-4 text-blue-100">One-touch emergency request with GPS location</p>
                <button className="bg-white hover:bg-gray-100 text-blue-600 px-4 py-2 rounded-lg font-bold transition-colors duration-200">
                  Download App
                </button>
              </div>

              <div className="bg-green-600 p-6 rounded-xl text-white text-center">
                <MessageSquare className="h-12 w-12 mx-auto mb-4" />
                <h4 className="text-xl font-bold mb-2">Live Chat</h4>
                <p className="mb-4 text-green-100">24/7 support for non-urgent questions</p>
                <button className="bg-white hover:bg-gray-100 text-green-600 px-4 py-2 rounded-lg font-bold transition-colors duration-200">
                  Start Chat
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border-2 border-gray-200">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="h-6 w-6 text-blue-600" />
                Response Times by Priority
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="font-semibold text-red-800">Critical (non-life threatening)</span>
                  <span className="text-red-600 font-bold">5-8 minutes</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                  <span className="font-semibold text-yellow-800">Urgent</span>
                  <span className="text-yellow-600 font-bold">8-12 minutes</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="font-semibold text-green-800">Standard</span>
                  <span className="text-green-600 font-bold">12-20 minutes</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Request Non-Urgent Assistance
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="urgency" className="block text-sm font-semibold text-gray-700 mb-2">
                  Urgency Level *
                </label>
                <select
                  id="urgency"
                  name="urgency"
                  required
                  value={formData.urgency}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                >
                  <option value="non-urgent">Non-urgent (within 4 hours)</option>
                  <option value="standard">Standard (within 1 hour)</option>
                  <option value="urgent">Urgent (within 30 minutes)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Describe Your Situation *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                  placeholder="Please describe the medical situation, injuries, or symptoms..."
                ></textarea>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800 text-sm font-semibold mb-2">
                  ⚠️ Important: This form is for non-emergency situations only
                </p>
                <p className="text-yellow-700 text-sm">
                  If this is a medical emergency or life-threatening situation, 
                  call 911 immediately. For urgent FastAid assistance, call 1-800-FASTAID.
                </p>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-bold text-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                <Mail className="h-5 w-5" />
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;