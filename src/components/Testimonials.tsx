import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Marie Dubois",
      age: "32 ans",
      program: "Perte de poids",
      image: "https://images.pexels.com/photos/1239288/pexels-photo-1239288.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Alexandre a complètement transformé ma relation au sport. J'ai perdu 15kg en 6 mois et je me sens incroyablement bien dans mon corps. Son approche bienveillante et professionnelle m'a permis de reprendre confiance en moi.",
      result: "-15kg en 6 mois",
      beforeAfter: {
        before: "78kg",
        after: "63kg"
      }
    },
    {
      name: "Thomas Martin",
      age: "28 ans",
      program: "Prise de masse",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Grâce aux programmes d'Alexandre, j'ai pris 12kg de muscle en 8 mois. Ses conseils en nutrition et ses séances personnalisées m'ont permis d'atteindre mes objectifs plus rapidement que je l'espérais.",
      result: "+12kg de muscle",
      beforeAfter: {
        before: "68kg",
        after: "80kg"
      }
    },
    {
      name: "Sarah Legrand",
      age: "35 ans",
      program: "Remise en forme",
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "Après deux grossesses, je pensais ne jamais retrouver ma forme. Alexandre m'a prouvé le contraire ! Un coaching adapté, une écoute exceptionnelle et des résultats au rendez-vous. Je recommande vivement !",
      result: "Retrouvé ma forme",
      beforeAfter: {
        before: "Fatiguée",
        after: "Énergique"
      }
    },
    {
      name: "Pierre Moreau",
      age: "45 ans",
      program: "Coaching senior",
      image: "https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=400",
      rating: 5,
      text: "À 45 ans, je croyais qu'il était trop tard pour commencer. Alexandre m'a montré que l'âge n'est qu'un chiffre. Ses programmes adaptés m'ont permis de retrouver une santé de fer et une énergie que je n'avais plus depuis des années.",
      result: "Santé retrouvée",
      beforeAfter: {
        before: "Sédentaire",
        after: "Actif"
      }
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section id="testimonials" className="py-20 bg-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ils ont
            <span className="bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent"> Réussi</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Découvrez les transformations incroyables de mes clients et laissez-vous inspirer
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Testimonial Content */}
              <div className="space-y-6">
                {/* Quote Icon */}
                <Quote className="w-12 h-12 text-green-500/50" />
                
                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-300 text-lg leading-relaxed">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Client Info */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-500/30"
                  />
                  <div>
                    <h4 className="text-white font-bold text-lg">{testimonials[currentIndex].name}</h4>
                    <p className="text-gray-400">{testimonials[currentIndex].age} • {testimonials[currentIndex].program}</p>
                  </div>
                </div>
              </div>

              {/* Results Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 border border-green-500/20 shadow-2xl">
                  <div className="text-center space-y-6">
                    {/* Result Badge */}
                    <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500/20 to-orange-500/20 rounded-full border border-green-500/30">
                      <span className="text-green-400 font-bold text-lg">
                        {testimonials[currentIndex].result}
                      </span>
                    </div>

                    {/* Before/After */}
                    <div className="grid grid-cols-2 gap-8">
                      <div className="text-center">
                        <p className="text-gray-400 text-sm uppercase tracking-wide mb-2">Avant</p>
                        <p className="text-2xl font-bold text-white">{testimonials[currentIndex].beforeAfter.before}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-gray-400 text-sm uppercase tracking-wide mb-2">Après</p>
                        <p className="text-2xl font-bold bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent">
                          {testimonials[currentIndex].beforeAfter.after}
                        </p>
                      </div>
                    </div>

                    {/* Program Info */}
                    <div className="pt-6 border-t border-gray-700">
                      <p className="text-gray-400 text-sm">Programme suivi</p>
                      <p className="text-white font-semibold">{testimonials[currentIndex].program}</p>
                    </div>
                  </div>
                </div>

                {/* 3D Decorative Elements */}
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-4 -right-4 w-16 h-16 border border-green-500/30 rounded-full"
                />
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-orange-500/20 to-green-500/20 rounded-lg rotate-45"
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-green-500/50 rounded-full flex items-center justify-center text-white transition-all duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex 
                      ? 'bg-green-500 scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="w-12 h-12 bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-green-500/50 rounded-full flex items-center justify-center text-white transition-all duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
        >
          {[
            { number: "500+", label: "Clients transformés" },
            { number: "4.9/5", label: "Note moyenne" },
            { number: "95%", label: "Objectifs atteints" },
            { number: "5 ans", label: "D'expérience" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-gray-800/50 rounded-2xl border border-gray-700/50 hover:border-green-500/30 transition-all duration-200"
            >
              <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;