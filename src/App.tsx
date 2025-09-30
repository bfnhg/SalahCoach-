import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Gallery />
      <Certifications />
      <Contact />
      
      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-orange-500 rounded-full"></div>
                <span className="text-white font-bold text-xl">FitCoach Pro</span>
              </div>
              <p className="text-gray-400 mb-4">
                Transformez votre corps et votre esprit avec un coaching personnalisé. 
                Diplômé d'État, certifié et passionné.
              </p>
              <p className="text-gray-500 text-sm">
                © 2024 Alexandre Martin - Coach Sportif. Tous droits réservés.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2">
                {['Coaching Salle', 'Coaching Online', 'Programmes Perso', 'Nutrition'].map(service => (
                  <li key={service}>
                    <a href="#services" className="text-gray-400 hover:text-green-400 transition-colors">
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>+33 6 12 34 56 78</li>
                <li>contact@alexandremartin-coach.fr</li>
                <li>Paris & Proche Banlieue</li>
                <li>Lun-Sam : 6h-21h</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;