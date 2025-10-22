import React, { useContext, useState } from 'react'
import { BsThreeDots } from 'react-icons/bs'
import { CiCircleQuestion } from 'react-icons/ci'
import { FaCircleCheck, FaRegFolder, FaSpotify } from 'react-icons/fa6'
import { IoIosAddCircleOutline, IoMdArrowDropright } from 'react-icons/io'
import { IoShareOutline } from 'react-icons/io5'
import { MdReportGmailerrorred } from 'react-icons/md'
import { RxCrossCircled } from 'react-icons/rx'
import { TfiNewWindow } from 'react-icons/tfi'
import { Tooltip } from 'react-tooltip'
import { PlayerContext } from '../Context/PlayerContext'

const ThreeDots = (props) => {
  const {albumSongData, toggleThreeDots, setToggleThreeDots, handleAddAlbmSngToLib, 
    addedAlbmSngToLib, setAddedAlbmSngToLib}=props;

    


   const handlealbmSngExclude=()=>{

   }




  return (
    <div onClick={()=>setToggleThreeDots(!toggleThreeDots)}
    className=' relative'>
    <a className='text-slate-400 hover:text-white cursor-pointer hover:scale-105 duration-150' data-tooltip-id='threedots'>
      <BsThreeDots size={"25px"}/>
    </a>
    <Tooltip id='threedots'><p>More options for {albumSongData?.name}</p></Tooltip> 
     
    <div className={`${toggleThreeDots? "flex":"hidden"} flex-col gap-1 absolute top-5  z-auto bg-[#252525] rounded-md w-64 px-1 py-1 text-sm text-slate-100`}>
      {/* add to library */}
      <div onClick={handleAddAlbmSngToLib} className='flex items-center gap-2 hover:bg-[#363636] w-full px-2 py-2 rounded-sm '>
        {
          addedAlbmSngToLib?
          <a className='flex items-center gap-2 '>
           <FaCircleCheck size={"20px"} className='text-green-600'/>
          <p>Remove from Your Library</p>
          </a>
            
           :
           <a className='flex items-center gap-2 '>
            <IoIosAddCircleOutline size={"20px"} className='text-gray-400'/>
           <p>Add to Your Library</p>
           </a>
           
        }
      
      </div>
       
       
    </div>
    </div>
  )
}

export default ThreeDots