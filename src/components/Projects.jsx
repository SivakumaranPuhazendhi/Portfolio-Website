import React from 'react'
import pw from "../assets/portfolio-website.png"
import td from "../assets/todo-app.png"
const Projectcard=({image,title,description,link})=>{
    return(
        <article className='relative max-w-sm bg-gray-800 rounded overflow-hidden shadow-lg group'>
            <div className='absolute z-0 w-40 h-40 sm:w-60 sm:h-60 bg-[#cd3cf5] rounded-full blur-3xl opacity-50 -top-5 left-10'></div>
            <div className='relative z-10'>
                <figure className='relative'>
                    <img src={image} alt={title} className='w-full h-48 object-cover transition transform duration-300 group-hover:scale-110' />
                    <div
    className="absolute inset-0 bg-purple-800 opacity-0 group-hover:opacity-50 transition-opacity duration-300"
  />
                    <a href={link} target='_blank' rel="noopener noreferrer" className='absolute h-50.5 inset-0 flex items-center justify-center bg-purple-800 opacity-0 group-hover:opacity-75 transition-opacity duration-300'>
                        <button className='bg-white font-medium text-black py-2 px-4 rounded-3xl shadow hover:text-white hover:bg-[#2879d5] '>
                            Live Preview
                        </button>
                    </a>
                </figure>
                <div className='px-6 py-4'>
                    <header>
                        <h3 className='text-white font-bold text-xl mb-2'>{title}</h3>
                    </header>
                    <p className='text-gray-200 text-base'>{description}</p>

                </div>
            </div>
        </article>
    )}


export default function Projects() {
    const listprojects=[
        {image:pw,title:"PORTFOLIO WEBSITE",description:"A simple and interactive task management application that allows users to add, update, and delete tasks efficiently. This project helped me understand UI design and basic application logic.",link:"https://github.com/SivakumaranPuhazendhi/Portfolio_Website" },
        {image:td,title:"TODO-APP",description:"A personal portfolio website designed to showcase my skills, projects, and contact details. Built with a modern UI, responsive layout, and smooth navigation to present my profile professionally." ,link:"https://sivakumaranpuhazendhi.github.io/todoapp/"},
        
    ] 
  return (
    <main className='p-4'>
        <section data-aos="fade-up" data-aos-delay="300" id='projects'>
        <header className='text-center'>
            <h1 className='text-3xl text-white sm:text-4xl font-bold mb-6'>
                My <span className='text-purple-400 '>Projects</span>
            </h1>
            <p className='text-gray-400 mt-2 sm:mt-4 text-sm sm:text-base'>
                Below are some of the projects I have built to apply my technical skills and gain practical experience. These projects reflect my learning journey and interest in web development and user-focused applications.
            </p>
        </header>
        </section>
        <section data-aos="fade-up" data-aos-delay='500' className='flex flex-wrap gap-4 justify-center mt-6'>
            {listprojects.map((projects,index)=>(
                <Projectcard  key={index} image={projects.image} title={projects.title} link={projects.link} description={projects.description}/>
            ))}
        </section>
    </main>
    
  )
}
