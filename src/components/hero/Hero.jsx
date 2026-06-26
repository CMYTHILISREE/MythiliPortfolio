import React from 'react'
import { FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp, FaDownload, FaExternalLinkAlt } from 'react-icons/fa'
import { motion } from 'framer-motion' // Import Framer Motion
import Navbar from '../navbar/Navbar'
import res from '../../assets/res.pdf'
import mythili from '../../assets/mythili.jpg'
import hi from '../../assets/hi.png'

export default function Hero() {
  return (
    <div className='relative overflow-hidden min-h-[550px] sm:min-h-[660px] flex flex-col'>
        <div className='md:h-[720px] h-[960px] md:w-[640px] w-[880px] right-0 bg-gradient-to-r from-orange-600 
        via-yellow-500 to-red-400 absolute rounded-full transform rotate-12 -top-20 shadow-[0_0_40px_rgb(255, 165, 0, 0.7)]'
        >
        </div>
        <Navbar /> 
        <section 
        data-aos='fade-up'
        data-aos-delay='250'
        className='text-white body-font z-10'>
            <div className='container mx-auto flex px-5 py-24 md:flex-row flex-col items-center'>
                <div className='lg:flex-grow md:w-1/2 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left
                mb-16 md:mb-0 items-center text-center relative'>
                    <img src={hi} data-aos='fade-up' data-aos-delay='400'
                     className='hidden sm:hidden md:hidden'/>
                <h1 className='title-font sm:text-4xl text-4xl mb-4 font-bold text-white'>Hi! I'm Mythili 😊</h1>
                <p className='mb-2 leading-relaxed text-lg font-semibold text-orange-300'>I build fast, modern websites for small businesses and startups that help them get more customers.</p>
                <p className='mb-8 leading-relaxed'>Innovative Full Stack Developer skilled in HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB. I thrive on building dynamic, high-performing web applications that deliver seamless user experiences. Passionate about turning ideas into reality through clean, efficient, and scalable code. 🚀    
                </p>
                <div className='flex flex-col sm:flex-row justify-center gap-4 sm:gap-6'>
                    <motion.a 
                        href={res} 
                        download
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <button className='group relative inline-flex items-center gap-2 text-white bg-gradient-to-r from-orange-500 via-orange-600 to-red-500 border-0 py-3 sm:py-4 px-6 sm:px-8 focus:outline-none rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-[0_0_30px_rgb(255,165,0,0.6)] transition-all duration-300 overflow-hidden w-full sm:w-auto justify-center sm:justify-start'>
                            <span className='absolute inset-0 bg-gradient-to-r from-red-500 via-orange-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
                            <FaDownload className='relative z-10 group-hover:animate-bounce' />
                            <span className='relative z-10'>Download CV</span>
                        </button>
                    </motion.a>
                    
                    <motion.a 
                        href="https://hi5cart.vercel.app" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <button className='group relative inline-flex items-center gap-2 text-white bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 border-0 py-3 sm:py-4 px-6 sm:px-8 focus:outline-none rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-[0_0_30px_rgb(59,130,246,0.6)] transition-all duration-300 overflow-hidden w-full sm:w-auto justify-center sm:justify-start'>
                            <span className='absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300'></span>
                            <FaExternalLinkAlt className='relative z-10 group-hover:rotate-45 transition-transform duration-300' />
                            <span className='relative z-10'>Visit hi5cart</span>
                        </button>
                    </motion.a>
                </div>

                {/* Social Links with Animations */}
                <div className='flex justify-center space-x-6 mt-6'>
                    {[
                        { icon: FaLinkedin, link: "https://www.linkedin.com/in/mythili-c-2a41a2239" },
                        { icon: FaGithub, link: "https://github.com/cmythilisree" },
                        { icon: FaEnvelope, link: "mailto:cmythilisree@gmail.com" },
                        { icon: FaWhatsapp, link: "https://wa.me/918884695310" }
                    ].map(({ icon: Icon, link }, index) => (
                        <motion.a 
                            key={index}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white text-3xl"
                            whileHover={{ scale: 1.2, y: -5, color: "#f59e0b" }} // Smooth bounce effect
                            whileTap={{ scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Icon />
                        </motion.a>
                    ))}
                </div>

                </div>
                <div className='lg:max-w-lg lg:w-full md:w-1/2 w-5/6'>
                   <img src={mythili} alt="hero" className='object-cover object-center rounded-full w-80 h-80' />
                </div>
            </div>
        </section>
    </div>
  )
}

