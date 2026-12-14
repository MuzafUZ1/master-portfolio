import React from 'react'
import './About.css'
import aboutMe from '../../assets/AboutMe.png'
import { FaArrowRight } from "react-icons/fa";

export const About = () => {
  return (
      <section className='Aboutbox'>
        <div className='container'>
          <article className='Main-aboutbox'>
            <div className='AboutMe-texts'>
              <h1>About Me</h1>
              <p>My introduction</p> 
            </div>
            <div className='aboutbox-disps'>
              
              <div className='aboutme_image'>
                <img src={aboutMe} alt="" />
              </div>
              
              <div className='Byaboutme-text'>

                <div className='aboutme_fullstackname'>
                  <h1>I am a Full-Stack Developer specializing in creating modern web applications, focusing on UI/UX, design, and full functionality including frontend, backend, SSL, domains, hosting, and SEO. I also architect frontend structures and ensure cross-device responsiveness.</h1>
                </div>

                <div className='Aboutme_yearstest'>
                  <div className='aboutme_displaymenu'>
                    <h4>4+</h4>
                    <p>Years of expenrience</p>
                  </div>
                  
                  <div className='aboutme_displaymenu'>
                    <h4>15+</h4>
                    <p>Real Projects</p>
                  </div>
                  
                  <div className='aboutme_displaymenu'>
                    <h4>50+</h4>
                    <p>Students</p>
                  </div>
                
                </div>

                <button className='main_aboutme_btn'>
                  <p>Download CV</p>
                  <FaArrowRight />
                </button>

              </div>
            </div>
          </article>
        </div>
      </section>
  )
}
