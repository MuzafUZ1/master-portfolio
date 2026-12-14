import React from 'react'
import './Contact.css'
import { contactData } from '../../main_data/Datas'
import { FiSend } from 'react-icons/fi'

export const Contact = () => {
  return (
    <section className='contact'>
      <div className='container'>
        <div className='contact-title'>
          <h1>Get In Touch</h1>
          <p>CONTACT ME</p>
        </div>

        <div className='contact-main'>
          <div className='contact-info'>
            {contactData.map((item) => (
              <div className='contact-card' key={item.id}>
                <div className='contact-icon'>
                  {item.icon}
                </div>

                <div className='contact-description'>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <form className='contact-form'>
            <div className='contact-inputs'>
              <input type='text' placeholder='Full Name' />
              <input type='email' placeholder='Email Address' />
            </div>

            <input type='text' placeholder='Subject' />
            <textarea placeholder='Your Message'></textarea>

            <button type='submit'>
              Send Message <FiSend />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}