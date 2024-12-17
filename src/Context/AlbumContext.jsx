import { useState } from "react";
import { createContext } from "react";
import toast from "react-hot-toast";


export const AlbumContext=createContext();

const AlbumContextProvider=(props)=>{

    const [hoverIcons, setHoverIcons]=useState(false);
    const [albumPlay, setAlbumPlay]=useState(false);
    const [likedSongs, setLikedSongs]=useState(false);
    const [songMoreOptions, setSongMoreOptions]=useState(false);


    const handleAlbumPlay=()=>{
        setAlbumPlay(!albumPlay)
    }

    const handleLikedSongIcon=async()=>{
        setLikedSongs(!likedSongs)
        if (likedSongs){
           await toast('Added to Liked Songs.')
        }else{
            await toast('Removed from Liked Songs.')
        }
    }

    const contextValue={
        hoverIcons, setHoverIcons,
        handleAlbumPlay,
        albumPlay, setAlbumPlay,
        handleLikedSongIcon,
        likedSongs, setLikedSongs,
        songMoreOptions, setSongMoreOptions,
        


    }
    return(
        <AlbumContext.Provider value={contextValue}>
            {props.children}
        </AlbumContext.Provider>
    )
}

export default AlbumContextProvider;