import React from 'react'
import './Header.css'

import { TbCirclesRelation } from "react-icons/tb";
import { LuLanguages } from "react-icons/lu";

export const Header = () => {
  return (
      <header>
        <div className='container'>
          <div className='Header_main'>
            <a href='/' className='main_header-descipription'>
              <h1>Muzaffar</h1>
            </a>
          
            <ul className='main_header-tags'>
              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <a href="/">About</a>
              </li>
              <li>
                <a href="/">Skills</a>
              </li>
              <li>
                <a href="/">Services</a>
              </li>
              <li>
                <a href="/">Portfolio</a>
              </li>
              <li>
                <a href="/">Contact</a>
              </li>
            </ul>  

            <div className='Main_icons'>
              <TbCirclesRelation/>
              <LuLanguages/>
            </div>
          </div>
        </div>
      </header>
  )
}
