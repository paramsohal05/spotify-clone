import { useContext, useState } from "react";
import { FaPlayCircle } from "react-icons/fa";
import { FaPauseCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { PlayerContext } from "../Context/PlayerContext";
import { FaPlay, FaPlaystation } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";
import { songsData } from "../assets/songsData";
import { albumsData } from "../assets/albumsData";

const CommonCard = ({ cardData }) => {
  const { setPlayStatus, playStatus, setTrack, track } =
    useContext(PlayerContext);

  const [showPlayIcon, setShowPlayIcon] = useState();

  const navigate = useNavigate();

  const handleCardPlay = (e) => {
    e.stopPropagation();
    if (!cardData?.songsIds?.includes(track?.id)) {
      const albumSongs = songsData?.filter((song) =>
        cardData?.songsIds?.includes(song?.id)
      );
      console.log("albumsongs", albumSongs);
      setTrack(albumSongs[0]);
      setPlayStatus(true);
    } else {
      setPlayStatus(!playStatus);
    }
  };
  return (
    <div
      onClick={() => navigate(`/album/${cardData?.id}`)}
      onMouseOver={() => setShowPlayIcon(true)}
      onMouseOut={() => setShowPlayIcon(false)}
      className={`hover:bg-[#2b2a2a] flex flex-col px-3 py-2 gap-1 rounded-md 
              cursor-pointer max-w-80 h-auto relative`}
    >
      <img
        className="w-full h-40 position-cover rounded-md"
        src={cardData?.image}
        alt={`${cardData?.name}`}
      />
      <p className="text-slate-300">{cardData?.name}</p>
      <p className="text-xs text-gray-400 overflow-x-hidden">
        {cardData?.releaseYear}
      </p>

      {/* hoverIcon */}
      <div
        onClick={handleCardPlay}
        className={`${
          showPlayIcon ? "flex" : "hidden"
        } flex-col absolute right-4 bottom-16 rounded-full text-green-600 bg-black border-none `}
      >
        {!cardData?.songsIds?.includes(track?.id) ? (
          <div>
            <a
              data-tooltip-id={`play${cardData?.name}`}
              data-tooltip-delay-show={500}
            >
              <FaPlayCircle size={"40px"} />
            </a>
            <Tooltip id={`play${cardData?.name}`} style={{ padding: "2px" }}>
              <p className="font-semibold">Play {cardData?.name}</p>
            </Tooltip>
          </div>
        ) : (
          <div>
            {playStatus ? (
              <div>
                <a
                  data-tooltip-id={`pause${cardData?.name}`}
                  data-tooltip-delay-show={500}
                >
                  <FaPauseCircle size={"40px"} />
                </a>
                <Tooltip
                  id={`pause${cardData?.name}`}
                  style={{ padding: "2px" }}
                >
                  <p className="font-semibold">Pause {cardData?.name}</p>
                </Tooltip>
              </div>
            ) : (
              <div>
                <a
                  data-tooltip-id={`active${cardData?.name}`}
                  data-tooltip-delay-show={500}
                >
                  <FaPlaystation size={"40px"} />
                </a>
                <Tooltip
                  id={`active${cardData?.name}`}
                  style={{ padding: "2px", backgroundColor: "green" }}
                >
                  {cardData?.songsIds?.length > 1 ? (
                    <p className="font-semibold">Active Album</p>
                  ) : (
                    <p className="font-semibold">Active Single</p>
                  )}
                </Tooltip>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommonCard;
