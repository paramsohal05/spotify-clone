import React, { useContext, useEffect, useState } from 'react'
import Container from '../components/Container'
import Heading from '../components/Heading'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { songsData } from '../assets/songsData'
import { albumsData } from '../assets/albumsData'
import { PlayerContext } from '../Context/PlayerContext'
import { IoLogoPlaystation, IoPauseCircleSharp, IoPlayCircleSharp } from 'react-icons/io5'
import { SiTrueup } from 'react-icons/si'
import PlayBtn from '../components/PlayBtn';
import AddtoLikeBtn from '../components/AddtoLikeBtn';
import ThreeDots from '../components/ThreeDots';
import { artistsData } from '../assets/artistData'
import SongCard2 from '../components/SongCard2'


const DisplaySong = () => {
  const {track, setTrack, setPlayStatus, playStatus, handlePlay}=useContext(PlayerContext)

  const [currentSong, setCurrentSong]=useState({})
  const [activeIcon, setActiveIcon]=useState(false)
  const [showText, setShowText]=useState("Show more");
  const [mainArtist, setMainArtist]=useState()
  const [popTracks, setPopTracks]=useState()
  const [showMoreTracks, setShowMoreTracks]=useState(false)
  const [songArtists, setSongArtists]=useState()
  const params=useParams();
  const songId=params.id;
  
  const navigate=useNavigate();

  
   
  useEffect(()=>{
    const findCurrentSong=()=>{
      const songInfo=songsData.filter((song)=>song?.id==songId)
      setCurrentSong(songInfo[0])
    }
    findCurrentSong()
  },[songId])

  

  const openAlbum=()=>{
    const album=albumsData?.filter(album=>album?.name==currentSong?.album)[0]
    const albmId=album?.id;
    navigate(`/album/${albmId}`)
    
  }

  const handleSongPlay=()=>{
    if(track?.id!==currentSong?.id){
      setTrack(currentSong)
      setPlayStatus(true)
      setActiveIcon(true)
    } else{
      setPlayStatus(!playStatus)
    }
    
  }

  const handleShowMore=()=>{
     if(showText==='Show more'){
        setShowText('Show less')
     } else{
        setShowText('Show more')
     }
  }

  useEffect(()=>{
    if(track?.id===currentSong?.id){
      setActiveIcon(true)
      }
  },[track, currentSong])

  useEffect(()=>{
    const findArtistsData=()=>{
      const songArtists=artistsData?.filter(artist=>currentSong?.singer?.includes(artist?.name))
      setSongArtists(songArtists)
      const mainArtist=songArtists?.filter(artist=>artist?.name===currentSong?.singer[0])[0]
      setMainArtist(mainArtist)
    }
  findArtistsData();
  },[currentSong])

useEffect(()=>{
  const popularTracks=songsData?.filter(track=>mainArtist?.popularTracks?.includes(track?.id))
  setPopTracks(popularTracks)
},[mainArtist])
  

  return (
    <Container className='flex flex-col gap-3 py-6 w-full h-full ' >
      {/* row1 photo and description */}
      <div className='w-full flex flex-col gap-4'>
        <div className='flex gap-6'>
          <img src={currentSong?.image} alt='songImage' className='max-w-44 h-44 rounded-md'/>
          <div>
            <Heading title='Song' className='text-base mb-3'/>
            <h1 className='text-5xl font-bold leading-tight'>{currentSong?.name}</h1>
            <p className='flex gap-1 text-sm text-gray-300 mt-5 items-center'>
            <img src={currentSong?.singerImage} alt='singerImage'
            className='w-10 h-10 rounded-full' data-tooltip-id={mainArtist?.id}
            title={mainArtist?.name}/>
            <Link to={`/artist/${mainArtist?.id}`}
            className='hover:underline cursor-pointer text-sm text-white'>
              {mainArtist?.name}
            </Link>
            <p onClick={openAlbum}
            className='hover:underline cursor-pointer text-sm text-white'>
            &#8226;{currentSong?.album}
            </p>
            <span data-tooltip-id={currentSong?.id} 
            title={currentSong?.releaseDate}>
              &#8226;{currentSong?.releaseYear}
            </span>
            <span>&#8226;{currentSong?.duration}</span>
            <span>&#8226;{currentSong?.listeners}</span>
            </p>
              
          </div>
        </div>
      </div>
      {/* row 2 three icons  */}
      <div className='flex gap-3 items-center'>
        {/* play pause */}
        <PlayBtn handleAlbumSongPlay={handleSongPlay} 
        activeAlbumSong={activeIcon} 
        currentSongId={currentSong?.id}
        size={'55px'}/>
        {/* add to like btn */}
        <AddtoLikeBtn ttContent={['Remove from Library','Save to Your Library', ]}
        ttId={['SaveLib', 'RemoveLib']}/>
        {/* threedots */}
        <ThreeDots albumSongData={currentSong}/>
      </div>
      {/* row 3 lyrics */}
      <div>
        <Heading title='Lyrics' className='hover:no-underline'/>
        <p className={`${showText==='Show more'?'line-clamp-6': 'line-clamp-none'} max-w-72 
        text-gray-300 mt-2 leading-6 tracking-wide
        `}>{currentSong?.lyrics}</p>
       <button onClick={handleShowMore} className='font-bold text-lg'>
        ...{showText}
       </button>
      </div>
      {/* row 4 artist  */}
      <div className='flex flex-col gap-2'>
        {
          songArtists?.map(({id, name, image})=>(
            <Link to={`/artist/${id}`} key={id} className='flex gap-3 items-center p-3 hover:bg-[#363636]
            rounded-lg'>
              <img src={image} alt='artistImage'
              className='w-20 h-20 rounded-full'/>
              <div>
              <p>Artist</p>
              <p className='text-lg font-semibold hover:underline'>{name}</p>
              </div>
              
            </Link>
          ))
        }
      </div>
      {/* ROW 5 popular tracks by*/}
      <div>
        <div>
        <span className='text-gray-400 text-sm'>Popular Tracks By 
        </span>
        <Heading title={mainArtist?.name} className='hover:no-underline text-xl'/>
        </div>
        <div className='flex flex-col gap-2 mt-3'>
          {
            popTracks?.slice(0, showMoreTracks? 4:2).map((track, index)=>(
              <SongCard2 key={track?.id}
              song={track} index={index}/>
            ))

          }
        </div>
        <button onClick={()=>setShowMoreTracks(!showMoreTracks)}
          className='text-sm text-gray-400 font-semibold hover:text-gray-300'>
          {showMoreTracks? "Show less": "See more"}
        </button>
      </div>
     
    </Container>
    
  )
}

export default DisplaySong