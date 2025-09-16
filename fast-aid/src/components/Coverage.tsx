import React from 'react';
import { MapPin, Clock, Users } from 'lucide-react';

const Coverage = () => {
  const cities = [
    { name: "New York", state: "NY", stations: 12, avgTime: "7 min" },
    { name: "Los Angeles", state: "CA", stations: 15, avgTime: "8 min" },
    { name: "Chicago", state: "IL", stations: 8, avgTime: "9 min" },
    { name: "Houston", state: "TX", stations: 6, avgTime: "8 min" },
    { name: "Phoenix", state: "AZ", stations: 5, avgTime: "9 min" },
    { name: "Philadelphia", state: "PA", stations: 7, avgTime: "7 min" },
    { name: "San Antonio", state: "TX", stations: 4, avgTime: "10 min" },
    { name: "San Diego", state: "CA", stations: 6, avgTime: "8 min" },
    { name: "Dallas", state: "TX", stations: 8, avgTime: "8 min" },
    { name: "Austin", state: "TX", stations: 4, avgTime: "9 min" },
    { name: "Jacksonville", state: "FL", stations: 3, avgTime: "11 min" },
    { name: "Fort Worth", state: "TX", stations: 3, avgTime: "10 min" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Service Coverage Areas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            FastAid operates in major metropolitan areas across the United States, 
            with strategically located response stations for optimal coverage
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Currently Serving</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {cities.map((city, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border hover:border-blue-300 transition-colors duration-200">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-gray-900">{city.name}, {city.state}</h4>
                    </div>
                    <div className="flex items-center gap-1 text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm font-semibold">Active</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{city.stations} stations</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{city.avgTime} avg</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-6">Expanding Nationwide</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-yellow-500 rounded-full p-2 mt-1">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Coming Soon</h4>
                  <p className="text-blue-100">Miami, Denver, Seattle, Atlanta, Boston, and 15 additional markets launching in 2025</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-green-500 rounded-full p-2 mt-1">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">Growing Team</h4>
                  <p className="text-blue-100">Actively recruiting certified medical professionals in all expansion markets</p>
                </div>
              </div>

              <div className="bg-blue-700/50 p-4 rounded-lg">
                <h4 className="font-bold mb-2">Don't see your city?</h4>
                <p className="text-blue-100 mb-4">Join our waitlist to be notified when FastAid comes to your area</p>
                <button className="bg-white hover:bg-gray-100 text-blue-600 px-6 py-2 rounded-lg font-bold transition-colors duration-200">
                  Join Waitlist
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-2xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-700 font-semibold">Cities Served</div>
              <div className="text-gray-500 text-sm">Across 15 states</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">180+</div>
              <div className="text-gray-700 font-semibold">Response Stations</div>
              <div className="text-gray-500 text-sm">Strategically located</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-700 font-semibold">Under 10 Minutes</div>
              <div className="text-gray-500 text-sm">Response time achieved</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;