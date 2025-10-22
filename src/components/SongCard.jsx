import { useContext, useState } from "react";
import { FaPlayCircle } from "react-icons/fa";
import { FaPauseCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../Context/PlayerContext";
import { FaPlay, FaPlaystation } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";

const SongCard = ({ song }) => {
  const { id, singer, name, image } = song;
  const { playWithId, setPlayStatus, playStatus, setTrack, track } =useContext(PlayerContext);

  const [showPlayIcon, setShowPlayIcon] = useState();

  const navigate = useNavigate();

  const handleSongPlay = () => {
    if (track?.id !== id) {
      setTrack(song);
      setPlayStatus(true);
    } else {
      setPlayStatus(!playStatus);
    }
  };

  return (
    <div
      onClick={() => playWithId(id)}
      onMouseOver={() => setShowPlayIcon(true)}
      onMouseOut={() => setShowPlayIcon(false)}
      className={`hover:bg-[#2b2a2a] flex flex-col px-3 py-2 gap-1 rounded-md 
          cursor-pointer max-w-60 relative`}
    >
      <img
        onClick={() => navigate(`/song/${id}`)}
        className="w-full h-40 position-cover rounded-md"
        src={image}
        alt="songPhoto"
      />
      <p className="text-slate-300">{name}</p>
      <p className="text-xs text-gray-400 overflow-x-hidden">{singer[0]}</p>
      <div
        onClick={handleSongPlay}
        className={`${
          showPlayIcon ? "flex" : "hidden"
        } flex-col absolute right-2 top-28 rounded-full text-green-600 bg-black border-none `}
      >
        {track?.id !== song?.id ? (
          <div>
            <a data-tooltip-id={name} data-tooltip-delay-show={500}>
              <FaPlayCircle size={"40px"} />
            </a>
            <Tooltip id={name} style={{padding: '2px'}}>
              <p className="font-semibold">Play {name}</p>
            </Tooltip>
          </div>
        ) : (
          <div>
            {playStatus ? (
              <div>
                <a data-tooltip-id={name} data-tooltip-delay-show={500}>
                  <FaPauseCircle size={"40px"} />
                </a>
                <Tooltip id={name} style={{padding: '2px'}}>
                  <p className="font-semibold">Pause {name}</p>
                </Tooltip>
              </div>
            ) : (
               <div>
                <a data-tooltip-id={name} data-tooltip-delay-show={500}>
                  <FaPlaystation size={"40px"} />
                </a>
                <Tooltip id={name} style={{padding: '2px', backgroundColor:'green'}}>
                  <p className="font-semibold">Active Song</p>
                </Tooltip>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SongCard;
