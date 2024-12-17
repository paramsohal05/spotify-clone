import React, { useEffect, useRef } from 'react'
import Home from '../Pages/Home'
import { Route, Routes, useLocation, useParams } from 'react-router-dom'
import DisplayAlbum from '../Pages/DisplayAlbum'
import { albumsData } from '../assets/assets'

const Display = () => {
    

  return (
    <>
    {/* window */}
    <div  className='w-[100%] lg:w-[68%] bg-[#121212] h-full text-white hidden lg:flex px-4 py-4 rounded-md overflow-auto'>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/album/:id' element={<DisplayAlbum/>}/>
        </Routes>
    </div></>
    
  )
}

export default Display