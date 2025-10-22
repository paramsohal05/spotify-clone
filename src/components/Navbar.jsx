import React, { useState } from 'react'
import { BsSpotify } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import { GoHome } from "react-icons/go";
import { PiBrowsersLight } from "react-icons/pi";
import { Tooltip } from 'react-tooltip';
import { MdOutlineArrowCircleDown } from "react-icons/md";
import { GoBell } from "react-icons/go";
import geet from '../assets/Images/geet.jpg';
import { MdOpenInNew } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';



const Navbar = () => {
    const {loggedIn, openHome}=useSelector(store=>store.app)
    
    const [searchBar, setSearchBar]=useState(false);
    const [bell, setBell]=useState(false);
    const [openProfile, setOpenProfile]=useState(false);

    const dispatch=useDispatch();

    const navigate=useNavigate();

    const handleHome= async()=>{
        await dispatch(setOpenHome(true));
        await navigate('/');
        
    }

    const handleWhatsNew=()=>{
        setBell(!bell)
    }
  return (
    <>
    {/* window with logged in*/}
    <div className={`${loggedIn? "flex":"hidden"} text-white px-2  items-center py-2 gap-4`}>
        {/* logo */}
        <div className='px-5 cursor-pointer'>
            <a data-tooltip-id='logo' data-tooltip-place='bottom-right' data-tooltip-variant='light' data-tooltip-delay-show={300} data-tooltip-offset={5}> <BsSpotify size={"30px"}/></a>
            <Tooltip id='logo' style={{padding:"1px"}} className='text-sm font-light rounded-none'>
                <p>Spotify</p>
            </Tooltip>
           
        </div>
        {/* home */}
        <div onClick={handleHome} className={`${openHome? "bg-white text-black":"bg-[#272727] text-slate-200"} p-2 rounded-full  hover:scale-105 duration-300 cursor-pointer`}>
            <a  className={`${openHome?"bg-white text-black":"bg-black text-slate-300"}  `} data-tooltip-id='home'data-tooltip-place='bottom' data-tooltip-offset={20}>
                <GoHome  size={"30px"}/></a>
            <Tooltip id='home' style={{padding:"1px"}}>
                <p>Home</p>
            </Tooltip>
            
        </div>
        {/* searchbar */}
        <div onClick={()=>setSearchBar(!searchBar)} className={`${searchBar? "border-2 border-white text-white": "hover:border-[0.5px] border-slate-700"} flex w-[43%] items-center gap-3 px-2 py-2 bg-[#272727] rounded-full text-slate-300 hover:text-white   hover:scale-100 duration-300 cursor-pointer`}>
            <a data-tooltip-id='search'><CiSearch size={"30px"}/></a>
            <Tooltip id='search'>
                <p>Search</p>
            </Tooltip>
            
            <input className='w-[90%] bg-transparent hover:text-slate-400 outline-none hover:font-normal'
            placeholder='What do you want to play?'/>
            <div className='border-s-[0.5px] border-s-slate-400 h-6'></div>
            <a data-tooltip-id='browse'><PiBrowsersLight size={"30px"}/></a>
            <Tooltip id='browse'>
                <p>Browse</p>
            </Tooltip>
        </div>
        {/* premium button */}
        <div className={`${searchBar?"invisible":"flex"} bg-white text-black px-3 py-1 cursor-pointer rounded-full font-medium hover:scale-105 duration-200`}>
            <p>Explore Premium</p>
        </div>
        {/* install app */}
        <div className={`flex items-center gap-1 cursor-pointer text-white bg-black px-3 py-1 rounded-full font-medium hover:scale-105 duration-200`}>
            <MdOutlineArrowCircleDown size={"20px"}/>
            <p>Install App</p>
        </div>
        {/* bell icon */}
        <div onClick={handleWhatsNew} className={`${bell? "bg-white text-black":"bg-black text-slate-400 hover:text-white"} cursor-pointer hover:scale-105 duration-200 rounded-full p-1`}>
            <a className={` hover:font-extrabold`} data-tooltip-id='bell'><GoBell size={"18px"}/></a>
            <Tooltip id='bell' style={{padding:"1px"}}>
                <p>What's New</p>
            </Tooltip>
        </div>
        {/* user account photo*/}
        <div onClick={()=>setOpenProfile(!openProfile)} className={`rounded-full p-2 bg-[#272727] cursor-pointer  relative`}>
            <a className='' data-tooltip-id='profile' data-tooltip-place='bottom'><img className='w-8 rounded-full position-cover' src={geet}/></a>
            <Tooltip id='profile' style={{padding:"1px"}} className='z-30'>
                <p>Param </p>
            </Tooltip>
            {/* popover */}
            <div className={`${openProfile? "flex": "hidden"} px-1 py-1 absolute top-14 right-1 bg-[#272727] w-52 rounded-md z-50`}>
                <ul className='w-full flex flex-col  gap-2'>
                    <li className='p-2 hover:bg-[#363636] rounded-sm cursor-pointer' target='_blank'>
                        <a className='flex justify-between items-center '>
                            <p>Account</p>
                            <MdOpenInNew size={"20px"}/>
                        </a>
                    </li>
                    <li className='p-2 hover:bg-[#363636] rounded-sm cursor-pointer'>
                        <a className='flex justify-between items-center  hover:underline'>
                            Profile
                        </a>
                    </li>
                    <li className='p-2 hover:bg-[#363636] rounded-sm cursor-pointer'>
                        <a className='flex justify-between items-center hover:underline' target='_blank'>
                            <p>Upgrade to Premium</p>
                            <MdOpenInNew size={"20px"}/>
                        </a>
                    </li>
                    <li className='p-2 hover:bg-[#363636] rounded-sm cursor-pointer'>
                        <a className='flex justify-between items-center  hover:underline'>
                            Settings
                        </a>
                    </li>
                    <p className='border-t-[1px] border-gray-700'></p>
                    <li className='p-2 hover:bg-[#363636] rounded-sm cursor-pointer'>
                        <a className='flex justify-between items-center '>
                            Logout
                        </a>
                    </li>
                </ul>
            </div>
        </div>

        
    </div>
    {/* window without logged in */}
      <div className={`${loggedIn? "hidden":"flex"} text-white px-2  items-center py-2 justify-between`}>
        {/* logo */}
        <div className='px-5 cursor-pointer'>
            <a data-tooltip-id='logo' data-tooltip-place='bottom-right' data-tooltip-variant='light' data-tooltip-delay-show={300} data-tooltip-offset={5}> <BsSpotify size={"30px"}/></a>
            <Tooltip id='logo' style={{padding:"1px"}} className='text-sm font-light rounded-none'>
                <p>Spotify</p>
            </Tooltip>
           
        </div>
        {/* middle part */}
        <div className='flex w-[50%]'>
             {/* home */}
        <div onClick={handleHome} className={`${openHome? "bg-white text-black":"bg-[#272727] text-slate-200"} p-2 rounded-full  hover:scale-105 duration-300 cursor-pointer`}>
            <a  className={`${openHome?"bg-white text-black":"bg-black text-slate-300"}  `} data-tooltip-id='home'data-tooltip-place='bottom' data-tooltip-offset={20}>
                <GoHome  size={"30px"}/></a>
            <Tooltip id='home' style={{padding:"1px"}}>
                <p>Home</p>
            </Tooltip>
            
        </div>
        {/* searchbar */}
        <div onClick={()=>setSearchBar(!searchBar)} className={`${searchBar? "border-2 border-white text-white": "hover:border-[0.5px] border-slate-700"} flex w-[90%] items-center gap-3 px-2 py-2 bg-[#272727] rounded-full text-slate-300 hover:text-white   hover:scale-100 duration-300 cursor-pointer`}>
            <a data-tooltip-id='search'><CiSearch size={"30px"}/></a>
            <Tooltip id='search'>
                <p>Search</p>
            </Tooltip>
            
            <input className='w-[90%] bg-transparent hover:text-slate-400 outline-none hover:font-normal'
            placeholder='What do you want to play?'/>
            <div className='border-s-[0.5px] border-s-slate-400 h-6'></div>
            <a data-tooltip-id='browse'><PiBrowsersLight size={"30px"}/></a>
            <Tooltip id='browse'>
                <p>Browse</p>
            </Tooltip>
        </div>
        </div>
        {/* right part  */}
         <div className='flex gap-6'>
            {/* signup */}
            <div className={`text-slate-400 font-bold hover:scale-105 px-3 py-2 duration-200 cursor-pointer hover:text-white`}>
                <p>Sign up</p>
            </div>
            {/* login */}
            <div className={`text-black px-5 py-2 rounded-full font-bold bg-white hover:scale-105 duration-200 cursor-pointer `}>
                <p>Log in</p>
            </div>

         </div>
      </div>
    </>
   
  )
}

export default Navbar