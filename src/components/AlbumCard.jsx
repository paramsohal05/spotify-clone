import { useContext, useState } from "react";
import { FaPlayCircle, FaPlaystation } from "react-icons/fa";
import { FaPauseCircle } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../Context/PlayerContext";
import { songsData } from "../assets/songsData";
import { Tooltip } from "react-tooltip";

const AlbumCard = ({ album }) => {
  const { id, singer, name, image } = album;

  const { track, setTrack, setPlayStatus, playStatus } =useContext(PlayerContext);

  const [showPlayIcon, setShowPlayIcon] = useState(false);

  const navigate = useNavigate();


  const handleAlbumPlay = (e) => {
    e.stopPropagation()
    if (!album?.songsIds?.includes(track?.id)) {
      const firstalbumSong = songsData?.filter((song) =>
        album?.songsIds.includes(song?.id)
      );
     setTrack(firstalbumSong[0]);
      setPlayStatus(true);
    }
  };

  return (
    <>
      {album?.songsIds?.includes(track?.id)? (
        <div
          onClick={()=>navigate(`/album/${id}`)}
          className={`hover:bg-[#2b2a2a] flex flex-col px-1 py-2 gap-1 rounded-md cursor-pointer max-w-60 relative`}
        >
          <img
            className="w-full h-44 rounded-md position-cover"
            src={image}
            alt="albumPhoto"
          />
          <p className="text-slate-300">{name}</p>
          <p className="text-xs text-gray-400 overflow-x-hidden">{singer}</p>
          <div onClick={(e)=>{ e.stopPropagation()
            setPlayStatus(!playStatus)}}
            className={`flex flex-col absolute right-2 bottom-16 rounded-full text-green-600 bg-black border-none`}
          >
          <div>
                {
                  playStatus? 
                  <div>
                   <a data-tooltip-id={`${name}by${singer}`} data-tooltip-delay-show={500}>
                    <FaPauseCircle size={"40px"}/>
                   </a>
                   <Tooltip id={`${name}by${singer}`} style={{padding: '2px'}}>
                    <p>Pause {name} by {singer}</p>
                   </Tooltip>
                  </div>
                  :
                  <div>
                     <a data-tooltip-id={`${name}by${singer}`} data-tooltip-delay-show={500}>
                    <FaPlaystation size={"40px"}/>
                   </a>
                   <Tooltip id={`${name}by${singer}`}  style={{padding: '2px', backgroundColor:'green'}}>
                    {album?.songsIds?.length > 1 ? 
                     <p>Active album</p>
                     :
                      <p>Active Single</p>}
                   
                   </Tooltip>
                  </div>
                }
              </div>
          </div>
        </div>
      ) : (
        <div
          onClick={()=>navigate(`/album/${id}`)}
          onMouseOver={() => setShowPlayIcon(true)}
          onMouseOut={() => setShowPlayIcon(false)}
          className={`hover:bg-[#2b2a2a] flex flex-col px-1 py-2 gap-1 rounded-md cursor-pointer 
    max-w-60 relative`}
        >
          <img
            className="w-full h-44 rounded-md position-cover"
            src={image}
            alt="albumPhoto"
          />
          <p className="text-slate-300">{name}</p>
          <p className="text-xs text-gray-400 overflow-x-hidden">{singer}</p>
          <div
            onClick={handleAlbumPlay}
            className={`${
              showPlayIcon ? "flex" : "hidden"
            } flex-col absolute right-2 bottom-16 rounded-full text-green-600 bg-black border-none`}
          >
           {
          !album?.songsIds?.includes(track?.id) &&
           <div>
              <a data-tooltip-id={`${name}by${singer}`} data-tooltip-delay-show={500}>
                    <FaPlayCircle size={"40px"}/>
                  </a>
                  <Tooltip id={`${name}by${singer}`}  style={{padding: '2px'}}>
                    <p>Play {name} by {singer}</p>
                  </Tooltip>
           </div>
           }
          </div>
        </div>
      )}
    </>
  );
};

export default AlbumCard;
