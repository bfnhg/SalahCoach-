import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Monitor, Target, Apple, Clock, Users, MapPin, Smartphone } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Dumbbell,
      title: "Coaching en Salle",
      description: "Entraînements personnalisés en salle de sport avec un suivi technique optimal.",
      features: ["Programmes sur mesure", "Suivi technique", "Motivation constante", "Évolution progressive"],
      price: "À partir de 60€/séance",
      popular: false
    },
    {
      icon: Monitor,
      title: "Coaching en Ligne",
      description: "Programmes d'entraînement personnalisés avec suivi vidéo et support permanent.",
      features: ["Programmes PDF", "Vidéos d'exercices", "Suivi WhatsApp", "Flexibilité horaire"],
      price: "À partir de 89€/mois",
      popular: true
    },
    {
      icon: Target,
      title: "Programmes Personnalisés",
      description: "Création de programmes spécifiques selon vos objectifs et contraintes.",
      features: ["Analyse complète", "Objectifs ciblés", "Adaptation continue", "Suivi régulier"],
      price: "À partir de 150€",
      popular: false
    },
    {
      icon: Apple,
      title: "Conseil Nutrition",
      description: "Plans alimentaires personnalisés pour optimiser vos performances et résultats.",
      features: ["Plan alimentaire", "Recettes adaptées", "Suivi nutritionnel", "Conseils shopping"],
      price: "À partir de 80€/mois",
      popular: false
    }
  ];

  const additionalServices = [
    { icon: Clock, text: "Disponible 7j/7" },
    { icon: Users, text: "Coaching en groupe" },
    { icon: MapPin, text: "Déplacement à domicile" },
    { icon: Smartphone, text: "App mobile dédiée" }
  ];

  return (
    <section id="services" className="py-20 bg-baby-pink-200 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mes
            <span className="bg-gradient-to-r from-green-400 to-orange-500 bg-clip-text text-transparent"> Services</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Des solutions adaptées à chaque profil, que vous soyez débutant ou confirmé, 
            en salle ou à la maison.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative group cursor-pointer ${
                service.popular ? 'lg:scale-105' : ''
              }`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-green-500 to-orange-500 text-white text-sm font-bold px-4 py-1 rounded-full z-10">
                  Le plus populaire
                </div>
              )}

              <div className={`relative h-full bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl p-8 border-2 transition-all duration-300 ${
                service.popular 
                  ? 'border-green-500/50 shadow-2xl shadow-green-500/20' 
                  : 'border-gray-700 hover:border-green-500/30 group-hover:shadow-xl group-hover:shadow-green-500/10'
              }`}>
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500/20 to-orange-500/20 rounded-2xl flex items-center justify-center border border-green-500/30">
                    <service.icon className="w-8 h-8 text-green-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{service.description}</p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-gray-300 text-sm flex items-center">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="pt-4 border-t border-gray-700">
                    <p className="text-green-400 font-bold text-lg">{service.price}</p>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full mt-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                    service.popular
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  En savoir plus
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl p-8 border border-gray-700"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">Services Complémentaires</h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.text}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-4 p-4 bg-gray-700/50 rounded-xl hover:bg-gray-700 transition-all duration-200"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-green-500/20 to-orange-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                  <service.icon className="w-5 h-5 text-green-400" />
                </div>
                <span className="text-white font-medium">{service.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >
          <h3 className="text-3xl font-bold text-white mb-4">Prêt à commencer votre transformation ?</h3>
          <p className="text-gray-400 text-lg mb-8">Contactez-moi pour une consultation gratuite de 30 minutes</p>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all duration-200"
          >
            Consultation Gratuite
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;