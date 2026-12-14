import React from 'react'
import './Service.css'
import { LuLayoutPanelLeft, LuAtom, LuGitBranch } from "react-icons/lu";
import { LuArrowRight } from "react-icons/lu"; 

export const Service = () => {
  return (
      <section className='services'>
        <div className='container'>
          <article className='servicesbox'>
            <div className='servicesbox-description'>
              <h1>Services</h1>
              <p>Professional Solutions</p>
            </div>
              
            <div className='servicesbox-boxitem'>
              
              <div className='servicesbox-textmain'>            
                <div className='servicesbox-iconbox'>
                    <LuLayoutPanelLeft />
                </div>

                <div className='servicesbox-textbox'>
                    <h1>UI/UX Development</h1>
                    <div className='servicesbox-textbox-bonusicon'>
                      <p>View more</p>
                      <LuArrowRight />
                    </div>
                </div>  
              </div>
              
              <div className='servicesbox-textmain'>            
                <div className='servicesbox-iconbox'>
                    <LuAtom />
                </div>

                <div className='servicesbox-textbox'>
                    <h1>UI/UX Development</h1>
                    <div className='servicesbox-textbox-bonusicon'>
                      <p>View more</p>
                      <LuArrowRight />
                    </div>
                </div>  
              </div> 
              <div className='servicesbox-textmain'>            
                <div className='servicesbox-iconbox'>
                    <LuGitBranch />
                </div>

                <div className='servicesbox-textbox'>
                    <h1>UI/UX Development</h1>
                    <div className='servicesbox-textbox-bonusicon'>
                      <p>View more</p>
                      <LuArrowRight />
                    </div>
                </div>  
              </div>
            </div>
            </article>
        </div>
      </section>
  )
}
