import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AlbumCard from "../src/components/AlbumCard";
import SongCard from '../src/components/SongCard';
import { albumsData } from "../src/assets/albumsData";
import { songsData } from "../src/assets/songsData";
import Footer from "../src/components/Footer";
import Heading from '../src/components/Heading';
import SeeAllBtn from '../src/components/SeeAllBtn';
import { Link } from "react-router-dom";
import { artistsData } from "../src/assets/artistData";
import ArtistCard from "../src/components/ArtistCard";
import Container from '../src/components/Container'

const App = () => {
  const dispatch = useDispatch();
  const [activeItem, setActiveItem] = useState("all");

  const handleAll = () => {
    setActiveItem("all");
  };

  const handleMusic = () => {
    setActiveItem("music");
  };

  const handlePodcasts = () => {
    setActiveItem("podcast");
  };
  return (
    <Container className='py-0 px-0'>
      {/* row1 nav */}
      <div className="flex z-20 w-full items-center gap-2 fixed bg-[#2b2a2a] py-4 px-4">
        {/* allbtn */}
        <button
          onClick={handleAll}
          className={`${
            activeItem === "all"
              ? "bg-white text-black"
              : "bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"
          }  px-3 py-1  rounded-full `}
        >
          All
        </button>
        {/* music btn */}
        <button
          onClick={handleMusic}
          className={`${
            activeItem === "music"
              ? "bg-white text-black"
              : "bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"
          }  px-3 py-1  rounded-full `}
        >
          Music
        </button>
        {/* podcast btn */}
        <button
          onClick={handlePodcasts}
          className={`${
            activeItem === "podcast"
              ? "bg-white text-black"
              : "bg-[#363636] hover:bg-[#3f3e3e] text-slate-200"
          }  px-3 py-1  rounded-full `}
        >
          Podcasts
        </button>
      </div>
      {/* maincontent */}
      <Container className="mt-12 px-4">
        {/* row1 top albums*/}
        <div className="my-2 flex flex-col gap-2">
          {/* top heading */}
          <div className="flex justify-between items-center pr-3">
            <Heading title={'Top Albums'} href={`/albums`}/>
            <SeeAllBtn title={`Show All`} url={`/albums`}/>
          </div>
          {/* bottom album list */}
          <div className="grid grid-cols-4 gap-4 ">
            {albumsData?.slice(0, 4).map((album) => (
              <AlbumCard key={album?.id} album={album} />
            ))}
          </div>
        </div>
      {/* row 2 trending Songs*/}
       <div className="my-2 flex flex-col gap-2">
          {/* top heading */}
          <div className="flex justify-between items-center pr-3">
            <Heading title={'Trending Songs'} href={`/songs`}/>
            <SeeAllBtn title={`Show All`} url={`/songs`}/>
          </div>
          {/* bottom album list */}
          <div className="grid grid-cols-4 gap-2">
            {songsData?.slice(0, 4)?.map((song) => (
              <SongCard key={song?.id} song={song} />
            ))}
          </div>
        </div>

        {/* row 3 popular artists */}
        <div className="my-2 flex flex-col gap-2">
          {/* top heading */}
          <div className="flex justify-between items-center pr-3">
            <Heading title={'Popular Artists'} href={`/artists`}/>
            <SeeAllBtn title={`Show All`} url={`/artists`}/>
          </div>
          {/* bottom album list */}
          <div className="grid grid-cols-5 gap-2">
            {artistsData?.slice(0, 5)?.map((artist) => (
              <ArtistCard key={artist?.id} artist={artist} />
            ))}
          </div>
        </div>
      </Container>
      {/* footer */}
      <Footer />
    </Container>
  );
};

export default App;
