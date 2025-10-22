import React, { useContext, useEffect, useState } from 'react'
import { songsData } from '../assets/songsData'
import { IoAddCircleOutline } from "react-icons/io5";
import { Tooltip } from 'react-tooltip';
import { IoIosShuffle } from "react-icons/io";
import { MdSkipPrevious } from "react-icons/md";
import { BsFillPauseCircleFill, BsFillPlayCircleFill } from "react-icons/bs";
import { FaPauseCircle, FaPlayCircle } from "react-icons/fa";
import { MdSkipNext } from "react-icons/md";
import { IoMdRepeat } from "react-icons/io";
import { MdOutlineRepeatOne } from "react-icons/md";
import { AiOutlinePlaySquare } from "react-icons/ai";
import { SiMikrotik } from "react-icons/si";
import { HiOutlineQueueList } from "react-icons/hi2";
import { TbDevicesCog } from "react-icons/tb";
import { GoMute } from "react-icons/go";
import { GoUnmute } from "react-icons/go";
import { CgMiniPlayer } from "react-icons/cg";
import { AiOutlineFullscreen } from "react-icons/ai";
import { useSelector } from 'react-redux';
import { PlayerContext } from '../Context/PlayerContext';
import { Link } from 'react-router-dom';
import { FaCircleCheck } from 'react-icons/fa6';
import AddtoLikeBtn from './AddtoLikeBtn';



const Player = () => {
  const {loggedIn}=useSelector(store=>store.app)
   
  const {seekBg, seekBar, playStatus, setPlayStatus, audioRef, track, time, handlePrevious, handleNext, seekSong, handlePlay,
    pauseWithId, addedSongToLib, setAddedSongToLib}=useContext(PlayerContext)
    console.log("Plyer Contextr", useContext(PlayerContext))


  const [shuffle, setShuffle]=useState(false);
  
  const [repeat, setRepeat]=useState(false)
  const [lyrics, setLyrics]=useState(false);
  const [queue, setQueue]=useState(false);
  const [connectDevice, setConnectDevice]=useState(false);
  const [mute, setMute]=useState(false)
  const prev=false;
  const next=false;

  const handleAddToLib=()=>{
    setAddedSongToLib(!addedSongToLib)
  }


  const handleShuffle=()=>{
    setShuffle(!shuffle)
  }
   
 const changePlayStatus=()=>{
  setPlayStatus(!playStatus);

 }

 useEffect(()=>{
  handlePlay()
 },[changePlayStatus])
  
  
  
  

  const handleRepeat=()=>{
    setRepeat(!repeat)
}

const handlePlayingView=()=>{
  setPlayStatus(!playStatus)
}

const handleLyrics=()=>{
  setLyrics(!lyrics)
}

const handleQueue=()=>{
  setQueue(!queue)
}

const handleDeiceConnection=()=>{
  setConnectDevice(!connectDevice)
}

const handleMute=()=>{
  setMute(!mute)
}

const handleMiniPlayer=()=>{
  
}

const handleFullScreen=()=>{
  
}


  const array=[
    {
      id:1,
      ttId:"shuffle",
      icon:[<IoIosShuffle size={"25px"} className='text-green-600'/>,  <IoIosShuffle size={"25px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Disable Shuffle", "Enable Shuffle",],
      Click:handleShuffle,
      uState:shuffle
      
    },
    {
      id:2,
      ttId:"previous",
      icon:[<MdSkipPrevious  size={"25px"} />,<MdSkipPrevious  size={"25px"} />],
      ttContent:["Previous", "Previous"],
      Click:handlePrevious,
      uState:prev
      
    },
    {
      id:3,
      ttId:"play",
      icon:[<FaPauseCircle size={"30px"} />, <BsFillPlayCircleFill size={"30px"}/>],
      ttContent:["Pause", "Play"],
      Click:changePlayStatus,
      uState:playStatus
      
    },
    {
      id:4,
      ttId:"next",
      icon:[<MdSkipNext size={"25px"} />,<MdSkipNext size={"25px"} />],
      ttContent:["Next", "Next"],
      Click:handleNext,
      uState:next
      
    },
    {
      id:5,
      ttId:"repeat",
      icon:[<IoMdRepeat className='text-green-600' size={"25px"} />,<IoMdRepeat className='text-slate-300 hover:text-white' size={"25px"} />],
      ttContent:["Disable repeat","Enable repeat", ],
      Click:handleRepeat,
      uState:repeat
      
    },

  ]

  const rightIcons=[
    {
      id:1,
      ttId:"view",
      icon:[<AiOutlinePlaySquare size={"20px"} className='text-green-600'/>,  <AiOutlinePlaySquare size={"20px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Now playing view", "Now playing view",],
      Click:handlePlayingView,
      uState:playStatus
      
    },
    {
      id:2,
      ttId:"lyrics",
      icon:[<SiMikrotik size={"20px"} className='text-green-600'/>,  <SiMikrotik size={"20px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Lyrics", "Lyrics",],
      Click:handleLyrics,
      uState:lyrics
      
    },
    {
      id:3,
      ttId:"queue",
      icon:[<HiOutlineQueueList size={"20px"} className='text-green-600'/>,  <HiOutlineQueueList size={"20px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Queue", "Queue",],
      Click:handleQueue,
      uState:queue
      
    },
    {
      id:4,
      ttId:"connect",
      icon:[<TbDevicesCog size={"20px"} className='text-green-600'/>,  <TbDevicesCog size={"20px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Connect to a device", "Connect to a device",],
      Click:handleDeiceConnection,
      uState:connectDevice
      
    },
    {
      id:5,
      ttId:"mute",
      icon:[<GoUnmute size={"20px"} className='text-slate-300 hover:text-white'/>,  <GoMute size={"20px"} className='text-slate-300 hover:text-white'/>],
      ttContent:[ "Mute", "Unmute",],
      Click:handleMute,
      uState:mute
      
    },
  ]
  
  return (
    <>
    {/* WINDOW logged in*/}
    <div className={`${loggedIn? "lg:flex":"hidden"} h-[10%] w-screen bg-black text-white px-4 my-2  items-center justify-between`}>
      {/* LEFT PART */}
      <div className='flex items-center gap-4'>
        <img  className="w-14 h-14 position-cover rounded-md cursor-pointer" src={track.image} alt='song image'/>
        <div className='flex flex-col gap-1'>
           <Link to={`/song/${track?.id}`}
           className='hover:underline cursor-pointer text-sm'>{track.name}</Link>
           <Link to={`/singer/${track?.singer}`}
           className='hover:underline text-xs text-slate-300 hover:text-white cursor-pointer'>
            {track.singer}
          </Link>
        </div>
          <AddtoLikeBtn handleAddToLib={handleAddToLib} 
          addedAlbmSngToLib={addedSongToLib} 
          ttContent={['Remove From Liked Songs', 'Add to Liked Song', ]}
          ttId={["Liked", "Disliked"]}/>
        
      </div>
      {/* middle part */}
      <div className='flex flex-col  ml-6'>
        {/* upper */}
        <div className='flex gap-3 items-center justify-center'>
          {
            array.map(({ttId, ttContent, id, Click, uState, icon})=>(
              <div onClick={Click} key={id} className='cursor-pointer'>
              <a data-tooltip-id={ttId} className={`text-slate-300 hover:text-white`}>{uState? icon[0]:icon[1]}</a>
              <Tooltip id={ttId} style={{padding:"2px"}} className='font-bold p-[1px]'>
                 {
                  uState?
                  <p>{ttContent[0]}</p> : <p>{ttContent[1]}</p>
                 }
              </Tooltip>
          </div>
            ))
          }
          
          

        </div>
        {/* bottom */}
        <div className='flex items-center gap-2'>
            <p>{time.currentTime.minute}:{time.currentTime.second}</p>
            <div ref={seekBg} onClick={seekSong} className='w-[50vw] h-1 max-w-[330px] bg-gray-700  rounded-full flex items-center'>
              <hr ref={seekBar} className='h-1 bg-green-900  rounded-full'/>
              <hr className='w-3 h-3 rounded-full bg-white cursor-pointer' />
            </div>
            <p>{time.totalTime.minute}:{time.totalTime.second}</p>

        </div>

         
      </div>
      {/* right part */}
      <div className='flex gap-2 items-center'>
        {
            rightIcons.map(({ttId, ttContent, id, Click, uState, icon})=>(
              <div key={id} className='cursor-pointer'>
              <a data-tooltip-id={ttId} onClick={Click} className={`text-slate-300 hover:text-white`}>{uState? icon[0]:icon[1]}</a>
              <Tooltip id={ttId} style={{padding:"2px"}} className='font-bold'>
                 {
                  uState?
                  <p>{ttContent[0]}</p> : <p>{ttContent[1]}</p>
                 }
              </Tooltip>
          </div>
            ))
          }
          <div className="w-20 h-1 bg-gray-700  rounded-full flex items-center ">
              <hr className='w-5 h-1 bg-green-900  rounded-full'/>
              <hr className='w-2 h-3 rounded-full bg-white cursor-pointer' />
          </div>
          <div className='cursor-pointer'>
              <a data-tooltip-id='miniplayer' onClick={handleMiniPlayer} className={`text-slate-300 hover:text-white`}> <CgMiniPlayer size={"20px"}/></a>
              <Tooltip id='miniplayer' style={{padding:"2px"}} className='font-bold p-[1px]'>
                 <p>Open Miniplayer</p>
              </Tooltip>
          </div>
          <div className='cursor-pointer'>
              <a data-tooltip-id='fullscreen' onClick={handleFullScreen} className={`text-slate-300 hover:text-white`}> <AiOutlineFullscreen size={"20px"}/></a>
              <Tooltip id='fullscreen' style={{padding:"2px"}} className='font-bold '>
                 <p>Full screen</p>
              </Tooltip>
          </div>
      </div>
    </div>
    {/* window without logged in  */}
    <div className={`${loggedIn? "hidden":"lg:flex"} h-[12%] w-screen bg-sky-600 text-white px-4 my-2  items-center justify-between`}>
      {/* left text */}
        <div className='w-[70%]  '>
           <p className='cursor-pointer'>Preview of Spotify</p>
           <p className='cursor-pointer'>Sign up to get unlimited songs and poscasts with occasional ads. No credit card needed.</p>
        </div>
        {/* right button */}
        <div className='bg-white text-black font-bold px-5 py-3 rounded-full cursor-pointer hover:scale-105 duration-100'>
           <p>Sign up for free</p>
        </div>
    </div>
    </>
)
    
}

export default Player