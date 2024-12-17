import React, { useContext, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { albumsData, songsData } from '../assets/assets';
import {FaSpotify} from "react-icons/fa6";
import { IoPlayCircleSharp } from "react-icons/io5";
import { Tooltip } from 'react-tooltip';
import { IoIosAddCircleOutline } from "react-icons/io";
import { FaCircleCheck } from "react-icons/fa6";
import { IoIosList } from "react-icons/io";
import { PlayerContext } from '../Context/PlayerContext';
import { IoPauseCircleSharp } from "react-icons/io5";
import toast, { Toaster } from 'react-hot-toast';
import { BsThreeDots } from "react-icons/bs";
import { MdReportGmailerrorred } from "react-icons/md";
import { TfiNewWindow } from "react-icons/tfi";
import { RxCrossCircled } from "react-icons/rx";
import { FaRegFolder } from "react-icons/fa6";
import { IoMdArrowDropright } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { IoIosAdd } from "react-icons/io";
import { IoShareOutline } from "react-icons/io5";
import { LuCopy } from "react-icons/lu";
import { ImEmbed } from "react-icons/im";
import { CiCircleQuestion } from "react-icons/ci";
import { IoReorderThreeOutline } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import { CiClock2 } from "react-icons/ci";
import AlbumSongsList from '../components/AlbumComponents/AlbumSongsList';

import { TbTableAlias } from 'react-icons/tb';
import Footer from '../components/Footer';




const DisplayAlbum = () => {
  const {playAlbum, handleAlbumPlay, addedAlbumToLib, setAddedAlbumToLib}=useContext(PlayerContext);
  

  const[threeDots, setThreeDots]=useState(false);
  const [toggleList, setToggleList]=useState(false);

  const {id}=useParams();
  
  
  const navigate=useNavigate();

  const handleAddToLib=async()=>{
      await setAddedAlbumToLib(!addedAlbumToLib);
      if(addedAlbumToLib===true){
           toast("Removed from Your Library.")
      }else{
        toast("Added to Your Library.",{
          position:"bottom-center",
      })
      }
  }
  return (
    <>
    {/* window */}
    <Toaster  position='bottom-center' reverseOrder={true} toastOptions={{
      duration:5000, style:{
        position:"relative",
        bottom:"100px"
      }

    }}/>
     <div className='flex flex-col gap-6 py-6 w-full h-full' >
       {/* row1 */}
       <div className='flex gap-3'>
         <img src={albumsData[id].image} className='w-32 rounded-md'/>
         <div className='flex flex-col gap-2'>
          <p className='font-semibold'>Playlist</p>
          <h1 className='text-5xl font-bold'>{albumsData[id].name}</h1>
          <p className='text-sm text-slate-300'>Your weekly update of the most played tracks right now- Global.</p>
          <p className='flex gap-1 text-sm text-slate-400'>
            <FaSpotify size={"22px"} className='text-green-500 bg-black rounded-full'/>
            <b className='hover:underline cursor-pointer text-sm text-white'>Spotify</b>
            <span >&#8226; 2,17,230 saves</span>
            <span>&#8226; about 2 hr 30 min</span>
            <span>&#8226; 1 new entry</span>
          </p>
         </div>
       </div>
       {/* row2 */}
       <div className='px-5 flex justify-between items-center '>
        {/* left icons */}
        <div className='flex items-center gap-4'>
          {/* playpauseicon */}
          <div onClick={handleAlbumPlay} className='cursor-pointer hover:scale-105 duration-150 '>
            
            <a data-tooltip-id={`${playAlbum? "pause":"play"}`} className='text-green-600 hover:text-green-500 bg-black'>
              {playAlbum?
              <IoPauseCircleSharp size={"55px"} />
             :
             <IoPlayCircleSharp size={"55px"} />
             }
            </a>
            <Tooltip id={`${playAlbum? "pause":"play"}`} style={{padding:"1px"}}>
              <p>{playAlbum? "Pause":"Play"} {albumsData[id].name}</p>
            </Tooltip>
            
          </div>
          {/* save to library */}
          <div  onClick={handleAddToLib} className='cursor-pointer hover:scale-105 duration-150 '>
            <Toaster/>
            <a data-tooltip-id={`${addedAlbumToLib? "remove":"library"}`} >
              {addedAlbumToLib?
              <FaCircleCheck className=' text-green-600 hover:text-green-500 bg-black rounded-full' size={"35px"} />
             :
             <IoIosAddCircleOutline className='text-slate-400 hover:text-white' size={"30px"} />
             }
            </a>
            <Tooltip id={`${addedAlbumToLib? "remove":"library"}`} style={{padding:"1px"}}>
              <p>{addedAlbumToLib? "Remove from Your Library":"Save to Your Library"} </p>
            </Tooltip>
            
          </div>
          {/* threedots */}
          <div className=' relative'>
             <a onClick={()=>setThreeDots(!threeDots)} className='text-slate-400 hover:text-white cursor-pointer hover:scale-105 duration-150' data-tooltip-id='threedots'><BsThreeDots size={"25px"}/></a>
             <Tooltip id='threedots'><p>More options for {albumsData[id].name}</p></Tooltip>
             <ThreeDots threeDots={threeDots} addedAlbumToLib={addedAlbumToLib} handleAddToLib={handleAddToLib}/>
          </div>
          
          
        </div>
        {/* right icons */}
        <div  className='relative'>
          <a onClick={()=>setToggleList(!toggleList)} className='flex items-center gap-2 cursor-pointer'>
          <p>List</p>
          <IoIosList size={"20px"}/>
          </a>
          <List toggleList={toggleList}/>
        </div>
        
       </div>
       {/* row3 */}
       <div className='text-gray-400 px-9 flex items-center justify-between py-3 border-b-[0.1px] border-slate-600'>
         <p><b className='mr-4'>#</b>Title</p>
         <p className='ml-16'>Album</p>
         <p>Date added</p>
         <div className='mr-6'>
         <a data-tooltip-id='duration'><CiClock2 className='text-gray-400' size={"22px"}/></a>
         <Tooltip id='duration' style={{padding:"1px"}}>Duration</Tooltip>
         </div>
        
       </div>
       {/* row4 */}
       <div className='flex flex-col gap-2'>
       {
          songsData.map((items)=>
          <AlbumSongsList items={items} key={items.id}/>)
         }
       </div>
       {/* footer */}
       <Footer/>
     </div>
    </>
   
  )
}

export default DisplayAlbum


const ThreeDots=({threeDots, addedAlbumToLib, handleAddToLib})=>{
    const [toggleFolderDropDown, setToggleFolderDropdown]=useState(false);
    const [toggleShareDropDown, setToggleShareDropdown]=useState(false);

  const handleExclude=async()=>{
    await toast('Listening to this playlist will have less impact on your taste profile and recommendations.')
  }
  return(
    <div className={`${threeDots? "flex":"hidden"} flex-col gap-1 absolute top-5  z-auto bg-[#252525] rounded-md w-64 px-1 py-1 text-sm text-slate-100`}>
      {/* add to library */}
      <div onClick={handleAddToLib} className='flex items-center gap-2 hover:bg-[#363636] w-full px-2 py-2 rounded-sm '>
        {
          addedAlbumToLib?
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
       
       {/* report */}
       <a className='flex items-center justify-between hover:bg-[#363636] text-gray-500 w-full px-2 py-2 rounded-sm'  target='_blank' aria-disabled>
        <span className='flex items-center gap-2'> 
        < MdReportGmailerrorred size={"20px"} className=''/>
        <p>Report</p>
        </span>
        <TfiNewWindow size={"20px"} />
        
       </a>
       {/* exclude */}
       <div onClick={handleExclude} className='flex items-center gap-2 hover:bg-[#363636] w-full px-2 py-2 rounded-sm  ' >
          <RxCrossCircled size={"20px"} className='text-gray-400'/>
          <p>Exclude from your taste profile</p>
       </div>
       {/* Add to folder */}
       <div onMouseOver={()=>setToggleFolderDropdown(true)} onMouseLeave={()=>setToggleFolderDropdown(false)} className='flex items-center justify-between hover:bg-[#363636] w-full px-2 py-2 rounded-sm relative '>
        <div className='flex items-center gap-2'>
        <FaRegFolder size={"20px"} className='text-gray-400'/>
        <p>Add to folder</p>
        </div>
        <IoMdArrowDropright size={"20px"}/> 
        <FolderDropdown toggleFolderDropDown={toggleFolderDropDown}/>
       </div>
       {/* share */}
       <div onMouseOver={()=>setToggleShareDropdown(true)} onMouseLeave={()=>setToggleShareDropdown(false)} className='flex items-center justify-between hover:bg-[#363636] w-full px-2 py-2 rounded-sm relative '>
        <div className='flex items-center gap-2'>
        <IoShareOutline size={"20px"} className='text-gray-400'/>
        <p>Share</p>
        </div>
        <IoMdArrowDropright size={"20px"}/> 
        <ShareDropdown toggleShareDropDown={toggleShareDropDown}/>
       </div>
       {/* recommendations */}
       <div className='flex items-center gap-2 hover:bg-[#363636] w-full px-2 py-2 rounded-sm  ' >
          <CiCircleQuestion size={"20px"} className='text-gray-400'/>
          <p>About recommendations</p>
       </div>
       {/* open in desktop */}
       <div className='flex items-center gap-2 hover:bg-[#363636] w-full px-2 py-2 rounded-sm  ' >
          <FaSpotify size={"20px"} className='text-gray-400'/>
          <p>Open in desktop app</p>
       </div>
    </div>
  )
}


const List=({toggleList})=>{
  const [toggleCompact, setToggleCompact]=useState(false);
  const [toggleListUp, setListUp]=useState(false);

  const handleCompact=async()=>{
    await setListUp(false);
    await setToggleCompact(true)
  }

  const handleListUp=async()=>{
    await setToggleCompact(false)
    await setListUp(true);
    
  }
  return(
    <div className={`${toggleList? "flex":"hidden"} flex-col  gap-2 absolute top-8 right-0 w-40 bg-[#363636] rounded-sm px-2 py-2`}>
       <p className='text-xs text-gray-400'>View as</p>
       {/* compact */}
       <div onClick={handleCompact} className={`${toggleCompact? "text-green-600":"text-gray-400"} flex items-center justify-between cursor-context-menu `}>
        <div className='flex items-center gap-2'>
        <IoReorderThreeOutline size={"23px"}/>
        <p>Compact</p>
        </div>
        {
          toggleCompact && <IoMdCheckmark size={"23px"} />
        }
       </div>
       {/* listup */}
       <div onClick={handleListUp} className={` ${toggleListUp? "text-green-600":"text-gray-400"} flex items-center justify-between cursor-context-menu`}>
        <div className='flex items-center gap-2'>
        <IoIosList size={"23px"}/>
        <p>List</p>
        </div>
        {
          toggleListUp && <IoMdCheckmark size={"23px"} />
        }
       </div>
    </div>
  )
}


const FolderDropdown=({toggleFolderDropDown})=>{
  return(
    <div className={`${toggleFolderDropDown? "flex":"hidden"} flex-col gap-1 absolute left-60 top-1 bg-[#313131] rounded-sm px-1 py-1 w-64 h-32 overflow-y-scroll`}>
     {/* FIND A FOLDER */}
     <div className='px-2 py-2 mx-1 bg-[#504e4e] flex items-center gap-2 rounded-sm'>
        <CiSearch size={"20px"}/>
        <input placeholder='Find a folder' className='bg-transparent outline-none text-gray-400'/>
     </div>
     {/* Create folder */}
     <div className='px-2 py-3 hover:bg-[#504e4e] flex items-center gap-2 rounded-sm'>
        <IoIosAdd size={"23px"}/>
        <p>Create folder</p>
     </div>
     {/* remove from folders */}
     <div className='px-2 py-3 hover:bg-[#504e4e] flex items-center gap-2 rounded-sm'>
        Remove from folders
     </div>
    </div>
  )
}

const ShareDropdown=({toggleShareDropDown})=>{
  return(
    <div className={`${toggleShareDropDown? "flex":"hidden"} flex-col gap-1 absolute left-60 top-1 bg-[#313131] rounded-sm px-1 py-1 w-44 h-28 overflow-y-scroll`}>
     {/* Copy link to playlist*/}
     <div className='px-2 py-3 hover:bg-[#504e4e] flex items-center gap-2 rounded-sm'>
        <LuCopy size={"23px"}/>
        <p>Copy link to playlist</p>
     </div>
     {/* remove from folders */}
     <div className='px-2 py-3 hover:bg-[#504e4e] flex items-center gap-2 rounded-sm'>
        <ImEmbed  size={"23px"}/>
        <p>Embed playlist</p>
     </div>
    </div>
  )
}