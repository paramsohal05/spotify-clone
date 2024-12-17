import React, { useContext, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setDisplayPlayIcon, setPlaySong } from '../Redux/appSlice';
import { FaPlayCircle } from "react-icons/fa";
import { FaPauseCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { PlayerContext } from '../Context/PlayerContext';

const SongItem = ({image, singer, name, id}) => {

    const {playWithId}=useContext(PlayerContext);

    const [playsong, setPlaySong]=useState();
    const [showPlayIcon, setShowPlayIcon]=useState();

    
  
  return (
          <div onClick={()=>playWithId(id)} onMouseOver={()=>setShowPlayIcon(true)} onMouseOut={()=>setShowPlayIcon(false)} className={`hover:bg-[#4c5252] flex flex-col px-1 py-2 gap-1 rounded-md cursor-pointer w-40 relative`}>
            <img className='w-40 position-cover rounded-md' src={image} alt='albumPhoto'/>
            <p>{name}</p>
            <p className='text-xs text-gray-400 overflow-x-hidden'>{singer}</p>
            <div onClick={()=>setPlaySong(!playsong)} className={`${showPlayIcon?"flex":"hidden"} flex-col absolute right-2 top-28 rounded-full text-green-600 bg-black border-none `}>
            {
              playsong?
              <FaPauseCircle size={"40px"} className='rounded-full' />
              :
              <FaPlayCircle size={"40px"} className='rounded-full' />
            }
          </div>
      </div>
    
  )
}

export default SongItem