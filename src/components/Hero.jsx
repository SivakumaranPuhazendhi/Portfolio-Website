import React from 'react'
import Navbar from "./Navbar"
import imghero from "../assets/GITHUB_PROFILE-removebg-preview.png"
import github from "../assets/github.png"
import instagram from "../assets/image-removebg-preview.png"
import linkedin from "../assets/linkedin.png"

export default function Hero() {
  return (
    <div className='relative overflow-hidden min-h-[550px] sm:min-h-[600px] flex flex-col items-center bg-gray-950'>
        <Navbar></Navbar>
        <div className='md:h-[550px] h-[500px] w-[450px] bg-gradient-to-r absolute from-[#6d2897] via-[#8e6cf5] to-[#bb61c5] transform rotate-45 z-0 right-2 top-28 rounded-3xl'></div>
        <main id='home' className='flex flex-col md:flex-row items-center justify-center w-full px-4
        md:px-52 pb-4 md:pb-24 md:pt-32 pt-24 mt-14 md:mt-0 z-10'>
        <section className="flex-1 mr-28 md:text-left mt-10 md:mt-0 relative" data-aos="fade-up"
          data-aos-delay="500">
              <div className="absolute -z-10 w-60 h-60 bg-[#cd3cf5] rounded-full blur-3xl opacity-50 -top-5 -left-12"></div>
              <header>
                <h1 className="text-4xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                  Sivakumaran Puhazendhi
                </h1>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#c744ec] mb-2">
                  Fresher at VIT
                </h2>
              </header>
              <p className="text-base sm:text-lg md:text-lg text-gray-200 mb-6">
                I am a Computer Science Engineering student at VIT Chennai with a strong interest in software development and modern web technologies. I enjoy building responsive web applications and solving problems through clean, efficient code. Currently, I am focused on strengthening my fundamentals and creating real-world projects to grow as a software engineer.</p>
              <div className="flex items-center space-x-4 mb-6">
                <a href="https://github.com/SivakumaranPuhazendhi"><img src={github} className="w-11 h-11" /></a>
                <a href="https://www.linkedin.com/in/sivakumaran-puhazendhi/"><img src={linkedin} className="w-11 h-11" /></a>
                <a href="https://www.instagram.com/_.ya_.itz_.siva_/?next=%2F&hl=en"><img src={instagram} className="w-11 h-11" /></a>
              </div>
              <a href="/Sivakumaran_Puhazendhi_CV.pdf" download>
                <button className="inline-flex text-white border-2 py-2 px-6 hover:bg-[#801b9c] hover:shadow-[0_0_40px_rgba(128,0,128,0.7)] rounded-full text-lg">
                  Download CV
                </button>
              </a>
            </section>
            <figure data-aos="fade-up" data-aos-delay="500" className='flex-1 flex justify-center md:justify-end mt-0'>
              <img src={imghero} alt="Siva Image" className='h-[300px] sm:h-[400px] md:h-[485px] w-[250px] sm:w-[480px] object-cover rounded-lg' />
            </figure>
        </main>
        </div>
        
  )
}
