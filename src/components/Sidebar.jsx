import React from 'react'
import {assets} from '../assets/assets'
import { Tooltip } from 'react-tooltip'
import { IoAdd } from "react-icons/io5";
import { IoMdArrowForward } from "react-icons/io";
import { useSelector } from 'react-redux';
import { MdLanguage } from "react-icons/md";


const Sidebar = () => {
  const {loggedIn}=useSelector(store=>store.app);

  

  return (
    <>
    {/* window logged in  */}
    <div className={`${loggedIn? "lg:flex":"hidden"} w-[30%] bg-[#121212] h-full text-white hidden flex-col  px-2  rounded-md gap-4`}>
        {/* row1 */}
         <Library/>
        {/* row2 */}
         <FirstPlaylist/>
        {/* row3 */}
        <Podcast/>
    </div>
    {/* window without logged in  */}
    <div className={`${loggedIn? "hidden":"lg:flex"} w-[30%] bg-[#121212] h-full text-white hidden flex-col  px-2  rounded-md gap-4`}>
        {/* row1 */}
        <Library/>
        {/* row2 */}
        <div className='flex flex-col gap-4 h-[45%] overflow-auto'>
           <FirstPlaylist/>
           <Podcast/>
        </div>
        {/* row3 */}
        <div className='px-4 py-4 flex flex-col gap-3'>
           <span className='text-xs text-gray-400 flex gap-4'>
              <a className='cursor-pointer'>Legal</a>
              <a className='cursor-pointer'>Safety & Privacy center</a>
              <a className='cursor-pointer'>Privacy Policy</a>
           </span>
           <span className='text-xs text-gray-400 flex gap-4'>
              <a className='cursor-pointer'>Cookies</a>
              <a className='cursor-pointer'>About Ads</a>
              <a className='cursor-pointer'>Accessibility</a>
           </span>
           <a className='text-white hover:underline cursor-pointer text-sm'>Cookies</a>
           
        </div>
        {/* row4 */}
        <div className='flex w-fit px-2 py-1 items-center gap-1 cursor-pointer border-[1px] border-gray-600 rounded-full hover:scale-100 duration-100 hover:border-2 hover:border-white'>
          <MdLanguage size={"20px"} /> 
          <p>English</p>
        </div>
    </div>
    </>
    
  )
} 

export default Sidebar

const FirstPlaylist=()=>{
  return(
    <div className='rounded-md bg-[#2b2a2a] p-4 flex flex-col gap-3'>
           <h1 className='font-bold'>Create your first playlist</h1>
           <p>It's easy, we'll help you</p>
           <button className='bg-white px-3 py-1 rounded-full text-black font-semibold w-fit hover:scale-105 duration-200'>Create playlist</button>
        </div>
  )
};

const Library=()=>{
  const {loggedIn}=useSelector(store=>store.app);

  return(
    <div className='flex p-2 text-slate-50 justify-between items-center'>
            <div className='cursor-pointer'>
                <a className="flex gap-2 " data-tooltip-id='collapse' data-tooltip-place='top'>
                <img className="w-6 " src={assets.stack_icon} alt=''/>
                <p className='font-bold'>Your Library</p>
                </a>
                <Tooltip id='collapse' className='p-1 font-bold'>
                    <p>Collapse Your Library </p>
                </Tooltip>
            </div>
            <div className='flex gap-2'>
                <div className='p-2 rounded-full hover:bg-[#2b2a2a] text-slate-300 hover:text-slate-50 cursor-pointer'>
                   <a data-tooltip-id='playlist'><IoAdd size={"24px"} /></a>
                   <Tooltip id='playlist' className='font-bold'>
                     <p>Create playlist or folder</p>
                   </Tooltip>
                </div>
                <div className={`${loggedIn? "flex":"hidden"} flex-col p-2 rounded-full hover:bg-[#2b2a2a] text-slate-300 hover:text-slate-50 cursor-pointer`}>
                   <a data-tooltip-id='show'><IoMdArrowForward size={"24px"} /></a>
                   <Tooltip id='show' className='font-bold'>
                     <p>Show more</p>
                   </Tooltip>
                </div>
                
                
            </div>
            
        </div>
  )
}

const Podcast=()=>{
  return(
    <div className='rounded-md bg-[#2b2a2a] p-4 flex flex-col gap-3'>
           <h1 className='font-bold'>Let's find some podcasts to follow</h1>
           <p>we'll keep you updated on new episodes</p>
           <button className='bg-white px-3 py-1 rounded-full text-black font-semibold w-fit hover:scale-105 duration-200'>Browse podcasts</button>
        </div>
  )
}