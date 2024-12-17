import React, { useContext } from 'react'
import { AlbumContext } from '../../Context/AlbumContext';
import { BsPause, BsPlay } from "react-icons/bs";
import { Tooltip } from 'react-tooltip';
import { IoAddCircleOutline } from "react-icons/io5";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";


const AlbumSongsList = (props) => {
  const {hoverIcons, handleAlbumPlay, albumPlay, handleLikedSongIcon, likedSongs, setSongMoreOptions, songMoreOptions, setHoverIcons}=useContext(AlbumContext)
   const {id, singer, name, image, album, duration}=props.items;
   
   
  return (
    <div onMouseOver={()=>setHoverIcons(true)} onMouseLeave={()=>setHoverIcons(false)}  className='flex hover:bg-[#272727] items-center justify-between rounded-sm px-9 py-3 h-14'>
       {/* left part */}
       <div className='w-48 flex items-center gap-2'>
        {/* serial no */}
        <div className='w-5'>
        {
          hoverIcons?
          <div onClick={handleAlbumPlay}>
              {
                albumPlay?
                <BsPause size={"20px"}/> : <BsPlay size={"20px"}/>
              }
          </div>
          :
          <p className={`${albumPlay? "text-green-600":"text-white"}`}>{id+1}</p>
        }
        </div>
        {/* title part */}
       
        <div className='flex gap-2 items-center'>
          <img src={image} alt='image' className='w-10 position-cover rounded-sm'/>
          <div>
            <p className={`${albumPlay? "text-green-600":"text-white"} hover:underline cursor-pointer`}>{name}</p>
            <p className='text-sm text-gray-400 hover:underline hover:text-white cursor-pointer'>{singer}</p>
          </div>
        </div>
       </div>
       {/* album */}
       <div className='w-24'>
         <p className={`${hoverIcons? "text-white":"text-gray-400"} text-sm hover:underline cursor-pointer`}>{album}</p>
       </div>
       {/* Date Added */}
       <div className={`w-20`}>
        <p className={`text-gray-400 text-sm`}>2 days ago</p>
       </div>
       {/* duration */}
       <div className={`w-20 flex gap-3 `}>
        {/* add to liked songs btton */}
        {
          hoverIcons &&
          <div onClick={handleLikedSongIcon}> 
          {
            likedSongs ?
            <div>
              <a  data-tooltip-id='likedsong' className='text-gray-400 hover:text-white cursor-pointer' ><IoAddCircleOutline size={"20px"}/> </a>
              <Tooltip id='likedsong'>Add to Liked Songs</Tooltip>
            </div>
            :
            <div>
              <a  data-tooltip-id='addplaylist' className='text-green-600  cursor-pointer' ><IoIosCheckmarkCircle size={"20px"}/> </a>
              <Tooltip id='addplaylist'>Add to playlist</Tooltip>
            </div>
          }
            
          </div>
        }
        {/* duartion */}
        <p className={`${hoverIcons? "ml-2":"ml-10"} text-sm text-gray-400`}>{duration}</p>
        {/* three dots */}
        {
          hoverIcons &&
          <div className=''> 
              <a data-tooltip-id={name}  className=' hover:text-white cursor-pointer' ><BsThreeDots size={"20px"}/> </a>
              <Tooltip id={name}>More options for {name} by {singer}</Tooltip>
              
          </div>
        }
       </div>
    </div>
  )


}

export default AlbumSongsList

