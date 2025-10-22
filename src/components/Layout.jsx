import React, { useContext } from 'react'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Player from '../components/Player'
import { PlayerContext } from '../Context/PlayerContext';

const Layout = ({children}) => {
  const {audioRef, track}=useContext(PlayerContext)
  console.log("Audio Ref", useContext(PlayerContext))

  return (
    <div className='bg-black h-screen text-white'>
      <Navbar/>
      <div className='h-[75%] gap-2 px-2 flex'>
         <Sidebar/>
         {children}
      </div>
      <Player/>
      <audio src={track.file} ref={audioRef}></audio> 
      
    </div>
  )
}

export default Layout