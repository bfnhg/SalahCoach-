import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Star, Users, Award } from 'lucide-react';
const kamal = '/img/salah.jpeg';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-20 w-32 h-32 border-2 border-green-500/20 rounded-full"
        />
        <motion.div
          animate={{
            rotate: [360, 0],
            y: [-20, 20, -20],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-20 w-24 h-24 bg-gradient-to-r from-green-500/10 to-orange-500/10 rounded-lg"
        />
        <motion.div
          animate={{
            x: [-10, 10, -10],
            rotate: [0, 180, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-10 w-16 h-16 border border-orange-500/30 rotate-45"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 font-medium mb-6"
            >
              <Star className="w-4 h-4 mr-2" />
              Coach Certifié • +500 Clients Transformés
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight"
            >
              Révélez Votre
              <span className="block bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent">
                Potentiel
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 mb-8 max-w-lg leading-relaxed"
            >
              Transformez votre corps et votre esprit avec un coaching personnalisé. 
              Atteignez vos objectifs fitness avec un expert à vos côtés.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex space-x-8 mb-8"
            >
              <div className="text-center">
                <div className="flex items-center">
                  <Users className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-2xl font-bold text-white">500+</span>
                </div>
                <p className="text-gray-400 text-sm">Clients</p>
              </div>
              <div className="text-center">
                <div className="flex items-center">
                  <Award className="w-5 h-5 text-orange-500 mr-2" />
                  <span className="text-2xl font-bold text-white">5</span>
                </div>
                <p className="text-gray-400 text-sm">Ans d'expérience</p>
              </div>
              <div className="text-center">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-2xl font-bold text-white">4.9</span>
                </div>
                <p className="text-gray-400 text-sm">Note moyenne</p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-200 flex items-center justify-center"
              >
                Commencer Maintenant
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group border-2 border-gray-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:border-green-500 transition-all duration-200 flex items-center justify-center"
              >
                <Play className="mr-2 w-5 h-5" />
                Voir mes résultats
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Image Card Agrandie */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[200px] sm:h-[300px] lg:h-[500px]">
              {/* 3D Card Effect */}
              <motion.div
                animate={{
                  rotateY: [0, 10, 0, -10, 0],
                  rotateX: [0, 4, 0, -4, 0],
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-orange-500/20 rounded-3xl backdrop-blur-sm border border-green-500/30"
                style={{ transform: 'perspective(1000px)' }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center scale-[1.05] rounded-3xl"
                  style={{
                    backgroundImage: `url(${kamal})`,
                     backgroundPosition: 'center 5%' 
                  }}
                />
                
                {/* Overlay pour Bio Courte */}
                <div className="absolute inset-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-2xl p-6 flex flex-col justify-end ring-1 ring-white/10">
                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-white mb-1">Salah Eddine Lahrach</h3>
                    <p className="text-gray-200 text-sm mb-4">Coach BPJEPS — Force & Nutrition</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400"
      >
        <div className="flex flex-col items-center">
          <span className="text-sm mb-2">Scroll</span>
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-green-500 rounded-full mt-2" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
