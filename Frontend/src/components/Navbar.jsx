import React from 'react'
import { NavLink } from "react-router-dom"
import Products from './Products'
const Navbar = () => {
  return (
    <>
  
    <div className=' bg-zinc-900 items-cente gap-16  flex py-3'>
        <img src="https://graphicsfamily.com/wp-content/uploads/edd/2020/12/Free-Logo-Design-Template-for-Online-Store-PNG-transparent.png" alt="" className='cursor-pointer w-20 h-12 ' />
        <div className='text-2xl flex gap-7 mt-2'>
        <Menu to = {'/'} title={'Home'} ></Menu>
        <Menu to = {'/products'} title={'Products'} ></Menu>
        </div>
      
    
       
       
       
    </div>
    
      
    </>
  )
}
 const Menu = ({ to ,title  })=>{
    return (
      <NavLink className={({isActive})=>{
      return  isActive ? "text-[tomato]" : ""
      }} to = {to}>{title}</NavLink>
    )
 }

export default Navbar
