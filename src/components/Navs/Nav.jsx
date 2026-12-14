import React from 'react'
import './Nav.css'
import { FiGithub } from "react-icons/fi";
import { MdOutlineMarkEmailUnread } from "react-icons/md";
import navphoto from '../../assets/Elonmusk.png'
import { IoSend } from "react-icons/io5";
import { navmain } from '../../main_data/Datas';

export const Nav = () => {
  return (
      <section className='main_nav'>
        <div className='container'>
          <article className='nav_box-pictures'>
            <div className='Main_navdisps'>
              <div className='main_logo-icons'>
                <FiGithub className='icon-github' />
                <MdOutlineMarkEmailUnread className='icon-github' />
                <IoSend className='icon-github'/>
              </div>

              {navmain.map((item) => (
                <div key={item.id} className='main_frontend-boxs'>
                  <div className='nav-description'>
                    <h1>{item.Name}</h1>
                  </div>
                  <div className='Nav-mini_description'>
                    <h4>{item.mininame}</h4>
                  </div>
                  <div className='Navdescriptionuz'>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className='Main_photonav'>
              <img src={navphoto} alt="Muzaffar" />
            </div>
          </article>
        </div>
      </section>
  )
}
