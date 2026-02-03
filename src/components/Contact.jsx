import React from 'react'
import imghero from "../assets/contact.png"
export default function Contact() {
  return (
    <section id='contact'
      data-aos="fade-up" data-aos-delay='300' className='min-h-screen overflow-hidden flex items-center justify-center p-6 mt-10 relative'>
      <article className='shadow-lg rounded-lg flex flex-col md:flex-row max-w-4xl w-full relative' id>
        <aside className='w-full md:w-1/2 relative'>
          <div className='absolute z-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px]
                sm:w-[#400px] h-[300px] sm:h-[400px] rounded-full bg-gradient-to-r from-[#6d2897] via-[#8e6cf5] to-[#bb61c5]
                shadow-[0_0_70px_rgba(182,0,182,0.7)]'></div>
          <img src={imghero} alt="contact image" className='h-[250px] sm:h-[400px] md:h-[485px] w-[300px] sm:w-[480px] object-cover rounded-t-lg md:rounded -r-lg relative' />
        </aside>
        <section className='p-8 w-full md:w-1/2'>
          <header className='mb-6'>
            <h2 className='text-4xl font-bold text-center text-white'>Contact Us</h2></header>
          <form
            onSubmit={(e) => {
              e.preventDefault()

              const name = e.target.name.value
              const email = e.target.email.value
              const message = e.target.message.value

              const subject = `Hi ${name}`
              const body = `From: ${email}\n\nMessage:\n${message}`

              const gmailURL =
                `https://mail.google.com/mail/?view=cm&fs=1&to=sivakumaranpuhazendhi@gmail.com` +
                `&su=${encodeURIComponent(subject)}` +
                `&body=${encodeURIComponent(body)}`

              window.open(gmailURL, "_blank")
            }}
            className="space-y-4"
          >


            <div><label htmlFor="name" className='block text-gray-300 font-medium mb-2'>Name</label>
              <input type="text" name='name' id='name' placeholder='Your name' className='w-full px-4 py-2 text-white bg-gray-900 rounded-lg focus:outline-none' />
            </div>
            <div><label htmlFor="email" className='block text-gray-300 font-medium mb-2'>Email</label>
              <input type="email" name='email' id='email' placeholder='Your Email' className='w-full px-4 py-2 text-white bg-gray-900 rounded-lg focus:outline-none' />
            </div>
            <div><label htmlFor="Message" className='block text-gray-300 font-medium mb-2 '>Message</label>
              <textarea name="message" id="message" placeholder="Your message" className="w-full px-4 py-2 text-white bg-gray-900 rounded-lg focus:outline-none"/>

            </div>
            <button type='submit' className='w-full text-white border-2 py-2 px-6 focus:outline-none hover:bg-[#801b9c] hover:shadow[0_0_4px_rgba(128,0,128,0.7)] rounded-full'>Send Message</button>
          </form></section>
      </article>
    </section>
  )
}
