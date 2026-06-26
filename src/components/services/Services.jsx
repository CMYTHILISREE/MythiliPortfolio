import React from 'react'
import { motion } from 'framer-motion'
import { FaShoppingCart, FaGlobe, FaRocket, FaPalette, FaSync } from 'react-icons/fa'

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Business Website',
      description: 'Professional business websites that showcase your brand and attract customers.',
      icon: FaGlobe,
      gradient: 'from-cyan-400 via-blue-500 to-purple-600',
      bgGradient: 'from-cyan-900/20 to-blue-900/20',
      borderColor: 'border-cyan-400/30',
      iconBg: 'from-cyan-500 to-blue-600'
    },
    {
      id: 2,
      title: 'Shopify Store',
      description: 'Easy shopping sites with secure payment integration and inventory management.',
      icon: FaShoppingCart,
      gradient: 'from-green-400 via-emerald-500 to-teal-600',
      bgGradient: 'from-green-900/20 to-emerald-900/20',
      borderColor: 'border-green-400/30',
      iconBg: 'from-green-500 to-emerald-600'
    },
    {
      id: 3,
      title: 'Landing Page',
      description: 'High-converting landing pages designed to capture leads and drive sales.',
      icon: FaRocket,
      gradient: 'from-orange-400 via-red-500 to-pink-600',
      bgGradient: 'from-orange-900/20 to-red-900/20',
      borderColor: 'border-orange-400/30',
      iconBg: 'from-orange-500 to-red-600'
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Stunning portfolio sites to showcase your work and skills professionally.',
      icon: FaPalette,
      gradient: 'from-pink-400 via-rose-500 to-red-600',
      bgGradient: 'from-pink-900/20 to-rose-900/20',
      borderColor: 'border-pink-400/30',
      iconBg: 'from-pink-500 to-rose-600'
    },
    {
      id: 5,
      title: 'Website Redesign',
      description: 'Modern redesigns to improve performance, aesthetics, and user experience.',
      icon: FaSync,
      gradient: 'from-violet-400 via-purple-500 to-indigo-600',
      bgGradient: 'from-violet-900/20 to-purple-900/20',
      borderColor: 'border-violet-400/30',
      iconBg: 'from-violet-500 to-purple-600'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id='services' className='relative overflow-hidden flex flex-col text-white body-font min-h-screen bg-gradient-to-b from-[#0d182e] via-[#1a2847] to-[#0d182e] py-20 sm:py-24 md:py-32'>
      {/* Animated Background Elements */}
      <div className='absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-orange-500/10 to-red-500/5 rounded-full blur-3xl -z-10'></div>
      <div className='absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-500/10 to-purple-500/5 rounded-full blur-3xl -z-10'></div>
      <div className='absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2 -translate-y-1/2'></div>

      <div className='container px-5 sm:px-6 lg:px-8 mx-auto max-w-7xl'>
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className='text-center mb-12 sm:mb-16 lg:mb-20'
        >
          <div className='inline-block mb-4'>
            <motion.span 
              className='text-orange-400 font-semibold text-sm sm:text-base tracking-widest uppercase'
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              ✨ What I Offer
            </motion.span>
          </div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className='text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-300 via-orange-400 to-red-400 bg-clip-text text-transparent'
          >
            Services
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className='text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-4'
          >
            I build <span className='text-orange-300 font-semibold'>fast, modern websites</span> for small businesses and startups that help them get more customers. 
            <br className='hidden sm:block' />
            From concept to deployment, I deliver <span className='text-orange-300 font-semibold'>professional solutions</span> tailored to your needs.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, amount: 0.2 }}
          className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-7 lg:gap-8'
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className='h-full'
                whileHover={{ y: -15 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`group h-full relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-7 lg:p-8 bg-gradient-to-br ${service.bgGradient} backdrop-blur-sm border-2 ${service.borderColor} shadow-2xl hover:shadow-2xl transition-all duration-500 flex flex-col items-center text-center`}>
                  
                  {/* Animated Background Gradient */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${service.bgGradient}`}></div>
                  
                  {/* Animated Border Glow */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl bg-gradient-to-r ${service.gradient} blur-xl -z-10`}></div>

                  {/* Icon Container */}
                  <motion.div 
                    className={`relative z-10 bg-gradient-to-br ${service.iconBg} p-5 sm:p-6 rounded-full mb-6 shadow-xl group-hover:shadow-2xl transition-all duration-500 transform`}
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className='text-white text-4xl sm:text-5xl' />
                  </motion.div>

                  {/* Content */}
                  <div className='relative z-10'>
                    <h3 className='text-xl sm:text-2xl font-bold mb-3 sm:mb-4 bg-gradient-to-r from-orange-300 to-orange-400 bg-clip-text text-transparent group-hover:from-white group-hover:to-orange-300 transition-all duration-300'>
                      {service.title}
                    </h3>
                    <p className='text-gray-300 text-sm sm:text-base leading-relaxed group-hover:text-gray-200 transition-colors duration-300'>
                      {service.description}
                    </p>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div 
                    className='relative z-10 mt-6 sm:mt-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300'
                    initial={{ x: -10 }}
                    whileHover={{ x: 5 }}
                  >
                    <span className='text-orange-400 text-2xl'>→</span>
                  </motion.div>

                  {/* Animated Counter */}
                  <div className='absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-500/20 border-2 border-orange-400/50 flex items-center justify-center text-orange-300 font-bold text-xs sm:text-sm group-hover:bg-orange-500/40 transition-colors duration-300'>
                    {String(service.id).padStart(2, '0')}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className='mt-16 sm:mt-20 lg:mt-24 text-center'
        >
          <p className='text-gray-300 text-base sm:text-lg mb-6 sm:mb-8'>
            Ready to start your project?
          </p>
          <motion.a 
            href='#contact'
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='inline-flex text-white bg-gradient-to-r from-orange-500 to-red-500 border-0 py-3 sm:py-4 px-8 sm:px-12 focus:outline-none hover:shadow-[0_0_40px_rgb(255,165,0,0.7)] rounded-full text-base sm:text-lg font-semibold transition-all duration-300'
          >
            Get Started
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
