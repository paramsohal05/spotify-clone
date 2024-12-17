import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setAll, setMusic, setPodcast } from '../Redux/appSlice';
import AlbumItem from '../components/AlbumItem';
import { albumsData } from '../assets/assets';
import { songsData } from '../assets/assets';
import SongItem from '../components/SongItem';
import Footer from '../components/Footer';



const Home = () => {
const {music, all, podcast}=useSelector(store=>store.app);
const dispatch=useDispatch();

const handleAll=()=>{
    dispatch(setAll(!all))
}

const handleMusic=()=>{
    dispatch(setMusic(!music))
}

const handlePodcasts=()=>{
    dispatch(setPodcast(!podcast))
}
  return (
    <div className='w-full overflow-y-auto relative'>
        {/* row1 nav */}
        <div className='flex z-30 w-full items-center gap-2 fixed bg-[#121212] py-4'>
            {/* allbtn */}
            <button onClick={handleAll} className={`${all? "bg-white text-black":"bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"}  px-3 py-1  rounded-full `}>
                All
            </button>
            {/* music btn */}
            <button onClick={handleMusic} className={`${music? "bg-white text-black":"bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"}  px-3 py-1  rounded-full `}>
                Music
            </button>
            {/* podcast btn */}
            <button onClick={handlePodcasts} className={`${podcast? "bg-white text-black":"bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"}  px-3 py-1  rounded-full `}>
                Podcasts
            </button>
        </div>
        {/* maincontent */}
        <div className='flex flex-col mt-10 py-4 z-20'>
            {/* row1 featured charts */}
            <div className='my-2 flex flex-col gap-2'>
                {/* top heading */}
                <div className='flex justify-between items-center pr-3'>
                    <h1 className='text-2xl font-bold cursor-pointer hover:underline'>Featured Charts</h1>
                    <h2 className='text-gray-400 cursor-pointer'>Show all</h2>
                </div>
                {/* bottom album list */}
                <div className='grid grid-cols-4 items-center gap-2 '>
                    {albumsData.map(({id, name, image, desc})=>
                    <AlbumItem key={id} name={name} image={image} desc={desc} id={id}/>)}
                </div>
            </div>
            {/* row 2 todays biggest hits */}
            <div className='my-2 flex flex-col gap-2'>
                {/* top heading */}
                <div className='flex justify-between items-center pr-3'>
                    <h1 className='text-2xl font-bold cursor-pointer hover:underline'>Today's biggest hits</h1>
                    <h2 className='text-gray-400 cursor-pointer'>Show all</h2>
                </div>
                {/* bottom album list */}
                <div className='grid grid-cols-4 items-center gap-2 overflow-auto '>
                    {songsData.map(({id, name, image, singer})=>
                    <SongItem key={id} name={name} image={image} singer={singer} id={id}/>)}
                </div>
            </div>
        </div>
        {/* footer */}
        <Footer/>
    </div>
  )
}


export default Home



