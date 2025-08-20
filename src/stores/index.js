import { configureStore } from "@reduxjs/toolkit"
import MovieSlice from './movie/index.js'
import infoLogin from './user/index.js'


export const store =configureStore({
    reducer:{
        //la noi chua cac reduce cua ung dung
        MovieSlice:MovieSlice,
        infoLogin:infoLogin,
      
    }
});