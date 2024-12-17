import React, { useContext } from 'react'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import Navbar from './components/Navbar'

import { PlayerContext } from './Context/PlayerContext'

const App = () => {
   
  const {audioRef, track}=useContext(PlayerContext);

 
  return (
    <div className='bg-black h-screen'>
      
      <Navbar/>
      <div className='h-[75%] gap-2 px-2 flex'>
         <Sidebar/>
         <Display/>
      </div>
      <Player/>
      <audio ref={audioRef} preload='auto' src={track.file}></audio>
      
    </div>
  )
}

export default App