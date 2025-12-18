import React from 'react'
import react from "../assets/react.png"
import html from "../assets/html.png"
import css from '../assets/css.png'
import js from "../assets/js.png"
import robot from "../assets/robot.png"
import { LuFolderMinus } from 'react-icons/lu'
export default function Skills() {
    const skillsData=[
        {id:1,image:html,title:"HTML",description:"Strong understanding of semantic HTML and page structure for building clean, accessible, and well-organized web pages."},
        {id:2,image:css,title:"CSS",description:"Skilled in styling responsive layouts using modern CSS techniques, including Flexbox, gradients, and animations."},
        {id:3,image:js,title:"JS",description:"Experience in implementing interactive features, handling user events, and managing application logic using JavaScript."},
        {id:4,image:react,title:"REACT.JS",description:"Familiar with building component-based user interfaces using React, including state management and reusable components."}
    ]
    const SkillBox=({image,title,description})=>{ return(
        <article className='bg-gray-800 p-4 sm:p-6 rounded-lg shadow-lg text-center hover:bg-purple-800 transition-all duration-300'>
            <figure className='flex justify-center mb-4'>
                <img src={image} alt={title} className='w-16 h-16 sm:w-20 sm:h-20 ' />
            </figure>
            <header>
                <h3 className='text-lg sm:text-xl font-bold mb-2'>{title}</h3>
            </header>
            <p className='text-shadow-gray-400 text-sm sm:text-base'>{description}</p>
        </article>
   ) }
  return (
    <section className='relative min-h-screen overflow-hidden flex flex-col items-center justify-center text-white px-4 py-10' id='skills'>
        <div className='absolute z-0 w-72 h-36 sm:w-96 sm:h-44 bg-[#cd3cf5] rounded-full blur-3xl opacity-50 top-10 sm:top-28
        left-1/2 transform  translate-x-1/2'></div>
        <img src={robot} alt="Left Picture" className='absolute z-10 left-2 top-2 sm:left-16 sm:top-32 transform -rotate-12 w-24 h-auto sm:w-32 opacity-70' />
        <div data-aos="fade-up" data-aos-delay="300" className='relative z-20 text-center space-y-6 sm:space-y-10 '>
            <header>
                <h1 className='text-3xl sm:text-4xl font-bold'>My Expertise <br />and <span className='text-purple-400'>Skills</span></h1>
                <p className='text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base'>
                    I have developed a solid foundation in core programming and web development technologies. My skill set focuses on building clean user interfaces, writing efficient code, and understanding the fundamentals of modern software development.
                </p>
            </header>
            <section data-aos="fade-up" data-aos-delay='500' className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-4'>
                {skillsData.map((skill)=>(
                    <SkillBox key={skill.id} image={skill.image} title={skill.title} description={skill.description}/>
                ))}
            </section>
        </div>
        <img src={robot} alt="Right picture" className='absolute z-10 right-2 top-2 sm:top-32 transform rotate-12 w-24 h-auto sm:w-32 opacity-70' />
    </section>    
)
}
