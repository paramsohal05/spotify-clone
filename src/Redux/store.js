import { configureStore } from "@reduxjs/toolkit";
import appRed from "./appSlice";

const store=configureStore({
    reducer:{
        app:appRed,
    },
    
})


export default store;
