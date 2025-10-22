import React, { useContext } from 'react'
import { IoLogoPlaystation, IoPlayCircleSharp } from 'react-icons/io5'
import { Tooltip } from 'react-tooltip'
import { PlayerContext } from '../Context/PlayerContext'
import { FaPauseCircle, FaPlayCircle, FaPlaystation } from 'react-icons/fa'

const PlayBtn = ({handleAlbumSongPlay, activeAlbumSong, currentSongId, size}) => {
   const {playStatus}=useContext(PlayerContext)
  return (
    <div onClick={handleAlbumSongPlay} className='text-green-600 rounded-full cursor-pointer
     hover:scale-105 duration-150'>
           {
            !activeAlbumSong? 
            <div>
               <a data-tooltip-id={`play${currentSongId}`} data-tooltip-delay-show={500}>
                <FaPlayCircle size={size}/>
               </a>
               <Tooltip id={`play${currentSongId}`} style={{padding:'2px'}}>
                 <p>Play</p>
               </Tooltip>
            </div>
            :
            <div>
              {
                playStatus? 
                <div>
                <a data-tooltip-id={`pause${currentSongId}`} data-tooltip-delay-show={500}>
                <FaPauseCircle size={size}/>
               </a>
               <Tooltip id={`pause${currentSongId}`} style={{padding:'2px'}}>
                 <p>Pause</p>
               </Tooltip>
                </div>
                :
                <div>
                   <a data-tooltip-id={`active${currentSongId}`} data-tooltip-delay-show={500}>
                <FaPlaystation size={size}/>
               </a>
               <Tooltip id={`active${currentSongId}`} style={{padding:'2px'}}>
                 <p>Active Song</p>
               </Tooltip>
                </div>
              }
            </div>
           }
    </div>
  )
}

export default PlayBtn