import React, { useContext, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { albumsData} from '../assets/albumsData';
import { songsData } from '../assets/songsData';
import { Tooltip } from 'react-tooltip';
import { IoIosList } from "react-icons/io";
import { PlayerContext } from '../Context/PlayerContext';
import toast, { Toaster } from 'react-hot-toast';
import { CiSearch } from "react-icons/ci";
import { IoIosAdd } from "react-icons/io";
import { LuCopy } from "react-icons/lu";
import { ImEmbed } from "react-icons/im";
import { IoReorderThreeOutline } from "react-icons/io5";
import { IoMdCheckmark } from "react-icons/io";
import { CiClock2 } from "react-icons/ci";
import SongCard2 from '../components/SongCard2';
import Footer from '../components/Footer';
import Container from '../components/Container';
import { MdCopyright } from "react-icons/md";
import { FcSoundRecordingCopyright } from "react-icons/fc";
import SeeAllBtn from '../components/SeeAllBtn';
import AlbumItem from '../components/AlbumCard';
import AddtoLikeBtn from '../components/AddtoLikeBtn';
import { libraryAlbumiIds } from '../assets/libraryData';
import PlayBtn from '../components/PlayBtn';
import ThreeDots from '../components/ThreeDots';
import { artistsData } from '../assets/artistData';
import { FaPauseCircle, FaPlayCircle } from 'react-icons/fa';
import { FaPlaystation } from 'react-icons/fa6';
import CommonCard from '../components/CommonCard';
import Heading from '../components/Heading'



const DisplayAlbum = () => {
  const {addedAlbumToLib, setAddedAlbumToLib, setPlayStatus, track,
    setTrack, handlePlay, playStatus}=useContext(PlayerContext);
  
 const [albumData, setAlbumData]=useState()
 const [albumSongs, setAlbumSongs]=useState()
 const [artistData, setArtistData]=useState({})
 const [otherAlbums, setOtherAlbums]=useState()
  const [activeAlbum, setActiveAlbum]=useState(false)
  const [toggleList, setToggleList]=useState(false);
  const [toggleThreeDots, setToggleThreeDots]=useState(false)

  const albumId=useParams().id;

 console.log('albumsongs', albumSongs)

  const navigate=useNavigate();

  const handleAlbumPlay=()=>{
    
   if(!albumData?.songsIds?.includes(track?.id)){
     setTrack(albumSongs[0])
     setPlayStatus(true)
   } else{
    setPlayStatus(!playStatus)
   }
}


  
  const handleAddToLib=async()=>{
    setAddedAlbumToLib(!addedAlbumToLib)
    
      
  }

 

  useEffect(()=>{
  const findAlbum=async()=>{
    const albumInfo=albumsData.filter((album)=>album?.id==albumId)[0]
    setAlbumData(albumInfo)
  }
  findAlbum()
    
 },[albumId])


useEffect(()=>{
  
  const fetchAlbumSongs=()=>{
    if(albumData?.songsIds){
    const albumSongs=songsData?.filter((song)=>albumData?.songsIds.includes(song.id))
  setAlbumSongs(albumSongs)}
  }
  fetchAlbumSongs()
},[albumData])

useEffect(()=>{
  const findArtistData=async()=>{
    const artist=artistsData?.filter((artist)=>artist?.name===albumData?.singer)
    setArtistData(artist[0])
  }
  findArtistData()
  
},[albumData])

useEffect(()=>{
  
   const activeSong=albumSongs?.find(song=>song?.id===track?.id)
   if(activeSong){
    setActiveAlbum(true)
   } else{
    setActiveAlbum(false)
   }
},[track, albumSongs])

useEffect(()=>{
  if(libraryAlbumiIds.includes(albumId)){
     setAddedAlbumToLib(true)
  } else{
    setAddedAlbumToLib(false)
  }
},[libraryAlbumiIds, albumId])

useEffect(()=>{
  const fetchOtherAlbums=()=>{
    const moreAlbums=albumsData?.filter((album)=>album?.singer===albumData?.singer)
 const otherAlbums=moreAlbums?.filter((album)=>album?.id!==albumData?.id)
 setOtherAlbums(otherAlbums)
  }
 fetchOtherAlbums()
},[albumData])

  return (
    <>
    {/* window */}
    <Toaster  position='bottom-center' reverseOrder={true} toastOptions={{
      duration:5000, style:{
        position:"relative",
        bottom:"100px"
      }

    }}/>
    <Container className='flex flex-col gap-6 py-6 w-full h-full text-white' >
       {/* row1 */}
       <div className='flex gap-4'>
         <img src={albumData?.image} alt='albumPoster' className='w-60 h-60 rounded-md hover:scale-105 duration-200'/>
         <div className='flex flex-col gap-2'>
          <p className='font-semibold mb-12 mt-3 text-white'>
            {
              albumData?.totalSongs===1? 'Single': 'Album'
            }
          </p>
          <h1 className='text-6xl font-bold text-white'>{albumData?.name}</h1>
          <p className='flex gap-1 text-sm text-slate-400 mt-5 items-center'>
            <img src={albumData?.singerImage} alt='singerImage'
            className='w-10 h-10 rounded-full' data-tooltip-id={albumData?.singer}
            title={albumData?.singer}/>
            <Link to={`/artist/${artistData?.id}`}
            className='hover:underline cursor-pointer text-sm text-white'>
              {albumData?.singer}
            </Link>
            <span data-tooltip-id={albumData?.id} 
            title={albumData?.releaseDate}>
              &#8226;{albumData?.releaseYear}
            </span>
            <span>&#8226;{albumData?.totalSongs} songs, {albumData?.totalAlbumDuration}</span>
          </p>
         </div>
       </div>
       {/* row2 */}
       <div className='px-5 flex justify-between items-center '>
        {/* left icons */}
        <div className='flex items-center gap-4'>
          {/* playpauseicon */}
           <div className='text-green-600 cursor-pointer hover:scale-105 duration-150' onClick={handleAlbumPlay}>
              {
              !albumData?.songsIds?.includes(track?.id)? 
              <div>
                <a data-tooltip-id={`play${albumData?.name}by${albumData?.singer}`} data-tooltip-delay-show={500}>
                  <FaPlayCircle size={"50px"}/>
                </a>
                <Tooltip id={`play${albumData?.name}by${albumData?.singer}`} style={{padding:'2px'}}>
                  <p>Play {albumData?.name}</p>
                </Tooltip>
              </div>
              :
              <div>
                {
                  playStatus? 
                  <div>
                     <a data-tooltip-id={`pause${albumData?.name}by${albumData?.singer}`} data-tooltip-delay-show={500}>
                  <FaPauseCircle size={"50px"}/>
                </a>
                <Tooltip id={`pause${albumData?.name}by${albumData?.singer}`} style={{padding:'2px'}}>
                  <p>Pause {albumData?.name}</p>
                </Tooltip>
                  </div>
                  :
                   <div>
                      <a data-tooltip-id={`active${albumData?.name}by${albumData?.singer}`} data-tooltip-delay-show={500}>
                  <FaPlaystation size={"50px"}/>
                </a>
                <Tooltip id={`active${albumData?.name}by${albumData?.singer}`} style={{padding:'2px'}}>
                  {
                    albumData?.songsIds?.length>1 ? <p>Active Album</p> :<p>Active Single</p>
                  }
                </Tooltip>
                   </div>
                }
              </div>
            }
           </div>




          {/* save to library */}
            <AddtoLikeBtn handleAddToLib={handleAddToLib} addedAlbmSngToLib={addedAlbumToLib}
            ttContent={["Remove from Your Library", "Save To Your Library",]}
            ttId={["remove","library"]}/>
          {/* threedots */}
          <ThreeDots albumSongData={albumData} toggleThreeDots={toggleThreeDots} 
          setToggleThreeDots={setToggleThreeDots} handleAddAlbmSngToLib={handleAddToLib}
          addedAlbmSngToLib={addedAlbumToLib} setAddedAlbmSngToLib={setAddedAlbumToLib}
          />
          
          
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
         <div className='mr-6'>
         <a data-tooltip-id='duration'><CiClock2 className='text-gray-400' size={"22px"}/></a>
         <Tooltip id='duration' style={{padding:"1px"}}>Duration</Tooltip>
         </div>
        
       </div>
       {/* row4 */}
       <div className='flex flex-col gap-2'>
       
       {
          albumSongs?.map((item, index)=>
          <SongCard2 song={item} key={item.id} releaseDate={albumData?.releaseDate} index={index}/>)
         }
       </div>
       {/* album date and label detail  */}
       <div>
         <p className='text-gray-400'>
          {albumData?.releaseDate}</p>
          {/* copyright for composition */}
         <p className='flex gap-1 items-center text-xs text-gray-400'>
          <MdCopyright/>
          <span>{albumData?.releaseYear} {albumData?.labelBy}</span>
          </p>
          {/* copyright for sound recording */}
          <p className='flex gap-1 items-center text-xs text-gray-400'>
          <FcSoundRecordingCopyright/>
          <span>{albumData?.releaseYear} {albumData?.labelBy}</span>
          </p>
       </div>

       {/* more by singername */}
       <div>
        {/* top headings */}
        <div className='flex justify-between items-center pr-3'>
             <Heading title={`More By ${albumData?.singer}`}/>
             <SeeAllBtn title='See discography'/>
        </div>
        {/* 3 album cards */}
        <div className='grid grid-cols-3 gap-2 mt-4'>
           {otherAlbums?.map((album)=>
           <CommonCard cardData={album} key={album.id}/>)
           }
        </div>
        
       </div>
       {/* footer */}
       <Footer/>
   
    </Container>
    </>
  )
}

export default DisplayAlbum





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