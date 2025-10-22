import React, { useContext, useEffect, useState } from "react";
import { AlbumContext } from "../Context/AlbumContext";
import { BsPause, BsPlay } from "react-icons/bs";
import { Tooltip } from "react-tooltip";
import { IoAddCircleOutline } from "react-icons/io5";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";
import { PlayerContext } from "../Context/PlayerContext";
import { songsData } from "../assets/songsData";
import { setPlayAlbum } from "../Redux/appSlice";
import { IoLogoPlaystation } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { artistsData } from "../assets/artistData";

const songCard2 = ({ song, releaseDate, index }) => {
  const { id, singer, name, image, album, duration, file } = song;

  const { setSongMoreOptions, songMoreOptions } = useContext(AlbumContext);
  const {
    track,
    setTrack,
    audioRef,
    playStatus,
    setPlayStatus,
    playWithId,
    handlePlay,
  } = useContext(PlayerContext);


  const [hoverIcons, setHoverIcons] = useState(false);
  const [play, setPlay] = useState(false);
  const [likedSongs, setLikedSongs] = useState(false);
  const [artists, setArtists]=useState([])

  const navigate=useNavigate()
  console.log("artists", artists)

  const handleAlbumPlay = () => {
    setPlayStatus(true);
    playWithId(id);
    // setTrack(playAlbmSong)
    // await setPlayStatus(true)
    // if(playStatus===true){
    //     audioRef.current.play();
    // }else{
    //   audioRef.current.play();
    // }
  };

  const handleLikedSongIcon = async () => {
    setLikedSongs(!likedSongs);
    if (likedSongs === true) {
      await toast("Added to Liked Songs.");
    } else {
      await toast("Removed from Liked Songs.");
    }
  };

  useEffect(()=>{
     const fetchArtistData=async()=>{
        const songArtists=artistsData?.filter((artist)=>singer?.includes(artist?.name))
        console.log('artistsData', songArtists)
        setArtists(songArtists)
     }
     fetchArtistData()
  },[singer])

  return (
    <div
      onMouseOver={() => setHoverIcons(true)}
      onMouseLeave={() => setHoverIcons(false)}
      className="flex hover:bg-[#272727] items-center justify-between rounded-sm px-9 py-3 h-14"
    >
      {/* left part */}
      <div className="w-48 flex items-center gap-2">
        {/* serial no */}
        <div className="w-5" onClick={handleAlbumPlay}>
          {hoverIcons ? (
            <div>
              {track.id === id ? (
                <p className="text-green-600">
                  <IoLogoPlaystation />{" "}
                </p>
              ) : (
                <p>
                  <a data-tooltip-id={singer + name}>
                    <BsPlay />
                  </a>
                  <Tooltip id={singer + name}>
                    <p>
                      Play {""}{" "}
                      <span>
                        {name} by {singer}
                      </span>
                    </p>
                  </Tooltip>
                </p>
              )}
            </div>
          ) : (
            <div>
              {track.id === id ? (
                <p className="text-green-600">
                  <IoLogoPlaystation />
                </p>
              ) : (
                <p className="text-white">{index + 1}</p>
              )}
            </div>
          )}
        </div>
        {/* title part */}

        <div className="flex gap-2 items-center">
          <img
            src={image}
            alt="image"
            className="w-10 position-cover rounded-sm"
          />
          <div className="w-fit">
            <Link
              to={`/song/${id}`}
              className={`${
                track.id === id ? "text-green-600" : "text-white"
              } hover:underline 
            cursor-pointer`}
            >
              {name}
            </Link>
            <p className="flex gap-1 w-60">
              {artists?.map((artist, index) => (
                <span onClick={()=>navigate(`/artist/${artist?.id}`)}
                  key={index}
                  className="text-sm  text-gray-400 
                  hover:underline hover:text-white cursor-pointer
                  transition-colors"
                >
                  {artist?.name}
                  {index < artists.length - 1 && ','}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
      {/* album */}
      <div className="w-24">
        <p
          className={`${
            hoverIcons ? "text-white" : "text-gray-400"
          } text-sm hover:underline cursor-pointer`}
        >
          {album}
        </p>
      </div>

      {/* duration */}
      <div className={`w-20 flex gap-3 `}>
        {/* add to liked songs btton */}
        {hoverIcons && (
          <div onClick={handleLikedSongIcon}>
            {likedSongs ? (
              <div>
                <a
                  data-tooltip-id="likedsong"
                  className="text-green-600  cursor-pointer"
                >
                  <IoIosCheckmarkCircle size={"20px"} />{" "}
                </a>

                <Tooltip id="likedsong">Add to Liked Songs</Tooltip>
              </div>
            ) : (
              <div>
                <a
                  data-tooltip-id="addplaylist"
                  className="text-gray-400 hover:text-white cursor-pointer"
                >
                  <IoAddCircleOutline size={"20px"} />{" "}
                </a>
                <Tooltip id="addplaylist">Add to playlist</Tooltip>
              </div>
            )}
          </div>
        )}
        {/* duartion */}
        <p className={`${hoverIcons ? "ml-2" : "ml-10"} text-sm text-gray-400`}>
          {duration}
        </p>
        {/* three dots */}
        {hoverIcons && (
          <div className="">
            <a
              data-tooltip-id={name}
              data-tooltip-variant="light"
              className="hover:text-white 
              cursor-pointer"
            >
              <BsThreeDots size={"20px"} />{" "}
            </a>
            <Tooltip id={name}>
              More options for {""}
              <span className="text-green-600 font-medium">{name} </span>by{" "}
              {singer}
            </Tooltip>
          </div>
        )}
      </div>
    </div>
  );
};

export default songCard2;
