import React from 'react'
import './Skills.css'
import { skillsData } from '../../main_data/Datas';

export const Skills = () => {
  return (
      <section className='myskils'>
        <div className='container'>
          <article className='skillsbox'>
            <div className='skills-box-description'>
              <h1>My Skills</h1>
            </div>

            <div className='skillsbox-btns'>
              <button className='active'>Frontend Developer</button>
              <button>Backend Developer</button>
              <button>UI/UX Designer</button>
              <button>Web Optimization</button>
              <button>Soft Skills</button>
            </div>

            <div className='variantbox'>
              {skillsData.map((skill) => (
                <div key={skill.id} className='variantchild'>
                  <div className='skill-top'>
                    <h1>{skill.name}</h1>
                    <h3>{skill.percentage}</h3>
                  </div>
                  <div className='foyizbox'>
                    <div 
                      className='foyizmenu' 
                      style={{ width: skill.percentage }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
  )
}
