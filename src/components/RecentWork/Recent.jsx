import React from 'react'
import './Recent.css'
import { Datas } from '../../main_data/Datas'


export const Recent = () => {
  return (
    <section className='Recent_works'>
      <div className='container'>

        <div className='recentwork-maxdescr'>
          <h1>Recent works</h1>
          <p>PORTFOLIO</p>
        </div>

        <div className='recent_tab-menu'>
          <button>All</button>
          <button>Fullstack</button>
          <button>Frontend</button>
          <button>Backend</button>
        </div>

        <div className='mainboxs'>
          {Datas.map((item) => (
            <div className='mainbox' key={item.id}>

              <img src={item.image} alt={item.title} />

              <div className='enterpricemain'>

                <div className='reklamas'>
                  {item.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                  ))}
                </div>

                <div className='recent-textbox'>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
