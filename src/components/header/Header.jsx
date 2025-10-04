import React from 'react'
import { Link, NavLink } from 'react-router'

export const Header = () => {
  return (
    <div>
      
      <h1>this is header</h1>

      <nav>
         {/* <Link to="/">Home</Link>
         <Link className='px-4 ' to="/mobiles">Mobiles</Link>
         <Link to="/leptop">Leptop</Link>
         <Link className='px-4' to="/About">About</Link>
         <Link to="/contact">Contact</Link> */}
        
        <NavLink to="/">Home</NavLink>
        <NavLink className='px-4 ' to="/mobiles">Mobiles</NavLink>
        <NavLink to="/leptop">Leptop</NavLink>
        <NavLink className='px-4' to="/About">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink className='px-4' to="/users">Users</NavLink>
        <NavLink to="/user2">User2</NavLink>
         <NavLink className='px-4' to="/posts">posts</NavLink>

      </nav>
      
      </div>
  )
}
