import React, { useState } from 'react'

import { FaPlayCircle } from "react-icons/fa";
import { FaPauseCircle } from "react-icons/fa";
import { useDispatch, useSelector } from 'react-redux';
import { setDisplayPlayIcon, setOpenHome} from '../Redux/appSlice';
import { useNavigate } from 'react-router-dom';

const AlbumItem = ({image, name, id, desc}) => {

  const [playAlbmSong, setPlayAlbmSong]=useState(false);
  const [showPlayIcon, setShowPlayIcon]=useState(false);

  const navigate=useNavigate();

  const dispatch=useDispatch();

  const OpenAlbumPage=()=>{
    dispatch(setOpenHome(false));
    navigate (`album/${id}`)
  }
  
  return (
    <div onClick={OpenAlbumPage} onMouseOver={()=>setShowPlayIcon(true)} onMouseOut={()=>setShowPlayIcon(false)} className={`hover:bg-[#4c5252] flex flex-col px-1 py-2 gap-1 rounded-md cursor-pointer w-40 relative`}>
        <img className='w-40 rounded-md position-cover' src={image} alt='albumPhoto'/>
        <p>{name}</p>
        <p className='text-xs text-gray-400 overflow-x-hidden'>{desc}</p>
        
        <div onClick={()=>setPlayAlbmSong(!playAlbmSong)} className={`${showPlayIcon? "flex":"hidden"} flex-col absolute right-2 top-28 rounded-full text-green-600 bg-black border-none `}>
          {
            playAlbmSong?
            <FaPauseCircle size={"40px"} className='rounded-full' />
            :
            <FaPlayCircle size={"40px"} className='rounded-full' />
          }
        
        </div>
    </div>
  )
}

export default AlbumItem
