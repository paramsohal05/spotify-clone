import bell_icon from './bell.png'
import home_icon from './home.png'
import like_icon from './like.png'
import loop_icon from './loop.png'
import mic_icon from './mic.png'
import next_icon from './next.png'
import play_icon from './play.png'
import pause_icon from './pause.png'
import plays_icon from './plays.png'
import prev_icon from './prev.png'
import search_icon from './search.png'
import shuffle_icon from './shuffle.png'
import speaker_icon from './speaker.png'
import stack_icon from './stack.png'
import zoom_icon from './zoom.png'
import plus_icon from './plus.png'
import arrow_icon from './arrow.png'
import mini_player_icon from './mini-player.png'
import queue_icon from './queue.png'
import volume_icon from './volume.png'
import arrow_right from './right_arrow.png'
import arrow_left from './left_arrow.png'
import spotify_logo from './spotify_logo.png'
import clock_icon from './clock_icon.png'

import img2 from './img2.jpg'
import img3 from './img3.jpg'
import img4 from './img4.jpg'
import img5 from './img5.jpg'

import img7 from './img7.jpg'
import img8 from './img8.jpg'
import img9 from './img9.jpg'
import peedan from './peedan.jfif'
import img10 from './img10.jpg'
import img11 from './img11.jpg'
import img12 from './img12.jpg'

import img14 from './img14.jpg'
import img15 from './img15.jpg'
import img16 from './img16.jpg'
import song1 from  './song1.mp3'
import song2 from  './song2.mp3'
import song3 from  './song3.mp3'
import Peedan from  './Peedan.mp3'
import KyaBaat from  './Kya Baat.mp3'
import tasveer from  './Tasveer.mp3'
import preWorkout from  './Pre Workout.mp3'
import gudti from  './Gudti.mp3'
import designer from  './Designer.mp3'
import sorry from  './Sorry.mp3'


export const assets = {
    bell_icon,
    home_icon,
    like_icon,
    loop_icon,
    mic_icon,
    next_icon,
    play_icon,
    plays_icon,
    prev_icon,
    search_icon,
    shuffle_icon,
    speaker_icon,
    stack_icon,
    zoom_icon,
    plus_icon,
    arrow_icon,
    mini_player_icon,
    volume_icon,
    queue_icon,
    pause_icon,
    arrow_left,
    arrow_right,
    spotify_logo,
    clock_icon
}

export const albumsData = [
    {   
        id:0,
        name: "Top 50 Global",
        image:img8,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#2a4365"
    },
    {   
        id:1,
        name: "Top 50 India",
        image:img9,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#22543d"
    },
    {   
        id:2,
        name: "Trending India",
        image:img10,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#742a2a"
    },
    {   
        id:3,
        name: "Trending Global",
        image:img16,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#44337a"
    },
    {   
        id:4,
        name: "Mega Hits,",
        image:img11,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#234e52"
    },
    {   
        id:5,
        name: "Happy Favorites",
        image:img15,
        desc:"Your weekly update of the most played tracks",
        bgColor:"#744210"
    }
]

export const songsData = [
    {
        id:0,
        name: "Peedan",
        image: peedan,
        file:Peedan,
        singer:"Nirvair Pannu",
        duration:"3:37",
        album:"L.B.E"
    },
    {
        id:1,
        name: "Kya Baat",
        image: img2,
        file:KyaBaat,
        singer:"Mankirt Aulakh",
        duration:"2:20",
        album:"Vol.1"
    },
    {
        id:2,
        name: "Designer",
        image: img3,
        file:designer,
        singer:"Teji Grewal",
        duration:"1:55",
        album:"Single track"
    },
    {
        id:3,
        name: "Pre Workout",
        image: img4,
        file:preWorkout,
        singer:"Jordan Sandhu",
        duration:"2:36",
        album:"ALPHA"
    },
    {
        id:4,
        name: "Gudti",
        image: img11,
        file:gudti,
        singer:"Pavitra Lassoi",
        duration:"3:27",
        album:"Laung Lachi 2"
    },
    {
        id:5,
        name: "Tasveer",
        image: img14    ,
        file:tasveer,
        singer:"Nirvair Pannu",
        duration:"3:53",
        album:"Flamboyant"
    },
    {
        id:6,
        name: "Sorry",
        image: img7,
        file:sorry,
        singer:"Mankirt Aulakh",
        duration:"3:00",
        album:"Vol.1"
    }
    
]