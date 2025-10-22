import React, { useContext, useEffect, useState } from 'react'
import { FaPauseCircle, FaPlayCircle, FaPlaystation } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import { songsData } from '../assets/songsData';
import { PlayerContext } from '../Context/PlayerContext';
import { Tooltip } from 'react-tooltip';

const ArtistCard = ({artist}) => {
  const {id, name, image}=artist;

  // context elements 
  const {track, setTrack, setPlayStatus, playStatus}=useContext(PlayerContext)

  // useStates
  const [showPlayIcon, setShowPlayIcon]=useState(false)
  const [artistSongs, setArtistSongs]=useState([]);

  // navigation
  const navigate=useNavigate();
  console.log('songsofArtist', artistSongs)

  // useEffects
  useEffect(()=>{
    const fetchArtistSongs=async()=>{
      const songs=songsData.filter(song=>song?.singer[0]===name)
      setArtistSongs(songs);
    }
    fetchArtistSongs();
  },[name])

  // functions
  const handleArtistPlay=()=>{
    if(artistSongs[0]?.id!==track?.id){
        setTrack(artistSongs[0])
        setPlayStatus(true)
    } else{
      setPlayStatus(!playStatus)
    }
  }

    return (
    <div onMouseOver={()=>setShowPlayIcon(true)} onMouseLeave={()=>setShowPlayIcon(false)} 
    onClick={()=>navigate(`/artist/${id}`)}
    className='relative hover:bg-[#2b2a2a] flex flex-col p-2 max-w-60 h-auto gap-1 rounded-lg cursor-pointer group'>
       <img src={image} alt={`${name}Image`}
        className='md:w-44 md:h-44 rounded-full self-center'/>
        {/* name */}
        <Link to={`/artist/${id}`} className='text-slate-300 font-semibold hover:underline'>
          {name}
        </Link>
        <p className='text-gray-500 text-sm font-medium'>Artist</p>

        {/* hover icon */}
        <div onClick={handleArtistPlay}
        className={`${showPlayIcon? 'flex': 'hidden'} absolute right-4 bottom-20 text-green-600 bg-black rounded-full`}>
             {
              track?.id!==artistSongs[0]?.id? 
              <div>
                <a data-tooltip-id={name} data-tooltip-delay-show={500}>
                  <FaPlayCircle size={'40px'}/></a>
                <Tooltip id={name} style={{padding:'2px',}}>
                   <p>Play {name} </p>
                </Tooltip>
              </div>
              :
              <div>
                {playStatus? 
                <div>
                   <a data-tooltip-id={name} data-tooltip-delay-show={500}>
                    <FaPauseCircle size={'40px'} />
                  </a>
                <Tooltip id={name}  style={{padding:'2px',}}>
                   <p>Pause {name} </p>
                </Tooltip>
                </div>
                
                  :
               <div>
                   <a data-tooltip-id={name} data-tooltip-delay-show={500}>
                    <FaPlaystation size={'40px'} />
                  </a>
                <Tooltip id={name}  style={{padding:'2px', backgroundColor:'green'}}>
                   <p>{name}</p>
                </Tooltip>
                </div>
                
                }
              </div>
             }
        </div>
    </div>
  )
}

export default ArtistCard