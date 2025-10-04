import React from 'react'
import { Header } from '../header/Header'
import { Outlet, useNavigation } from 'react-router'
import Footer from '../Footer/Footer'
import SideBar from '../SideBar/SideBar'

export const Root = () => {
  const navigetion = useNavigation();
  const isNavigetion = Boolean(navigetion.location);

  return (
    <div>
        <Header></Header>
       <div className='flex gap-6 p-7'>
          <SideBar></SideBar>
          {isNavigetion && <span>Loading...</span>}
          <Outlet> </Outlet>
        
       </div>
        <Footer></Footer>
    </div>
  )
}
