import { createSlice } from "@reduxjs/toolkit";

export const appSlice=createSlice({
    name:"app",
    initialState:{
         loggedIn:true,
         all:true,
         music:false,
         podcast:false,
         displayPlayIcon:false,
         playSong:false,
         openAlbumThreeDot:false,
         openHome:false,
        

         

    },
    reducers:{
        setLoggedIn:(state, action)=>{
            state.loggedIn=action.payload
        },
        setMusic:(state, action)=>{
            state.music=action.payload
        },
        setPodcast:(state, action)=>{
            state.podcast=action.payload
        },
        setAll:(state, action)=>{
            state.all=action.payload
        },
        setDisplayPlayIcon:(state, action)=>{
            state.displayPlayIcon=action.payload
        },
        setPlaySong:(state, action)=>{
            state.playSong=action.payload
        },
        setPlayAlbum:(state, action)=>{
            state.playAlbum=action.payload
        },
        setLibraryAdded:(state, action)=>{
            state.libraryAdded=action.payload
        },
        setOpenAlbumThreeDot:(state, action)=>{
            state.openAlbumThreeDot=action.payload
        },
        setOpenHome:(state, action)=>{
            state.openAlbumThreeDot=action.payload
        },
    


    }
})

export const {setLoggedIn, setMusic, setPodcast, setAll, setPlaySong, setDisplayPlayIcon, setPlayAlbum, setLibraryAdded, setOpenAlbumThreeDot, setOpenHome }=appSlice.actions;
export default appSlice.reducer;