import React from 'react';
import { Phone, Shield, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Shield className="h-8 w-8 text-white" />
              <span className="text-xl font-bold">FastAid</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Emergency Medical Help
              <span className="text-yellow-300 block">When Seconds Count</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Professional first aid support delivered to your location in under 8 minutes. 
              Certified medical professionals available 24/7 for non-life-threatening emergencies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a 
                href="tel:+1-800-FASTAID" 
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                <Phone className="h-6 w-6" />
                Call Now: 1-800-FASTAID
              </a>
              <button className="bg-white hover:bg-gray-100 text-blue-600 px-8 py-4 rounded-lg font-bold text-lg transition-colors duration-200 shadow-lg">
                Request Online
              </button>
            </div>

            <div className="flex items-center gap-6 text-sm text-blue-100">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>Avg 8-min response</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                <span>Licensed professionals</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">When to Call FastAid</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-green-500 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold">Minor injuries & wounds</p>
                    <p className="text-sm text-blue-100">Cuts, burns, sprains</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-green-500 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold">Sudden illness</p>
                    <p className="text-sm text-blue-100">Fever, nausea, dizziness</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-green-500 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="font-semibold">Workplace incidents</p>
                    <p className="text-sm text-blue-100">Non-critical injuries</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-red-500/20 rounded-lg border border-red-400/50">
                <p className="text-sm font-semibold text-red-200">
                  ⚠️ For life-threatening emergencies, always call 911 first
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;