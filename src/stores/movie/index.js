import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    listMovie: [],
    bannerMovie: []
    
}

const MovieSlice = createSlice({
  name: 'MovieSlice',
  initialState,
  reducers: {
    setListMovieAction:(state,action)=>{
        state.listMovie=action.payload;
    },
    setBannerMovieAction:(state,action)=>{
        state.bannerMovie=action.payload;
    }
  }
});

export const { setListMovieAction, setBannerMovieAction } = MovieSlice.actions

export default MovieSlice.reducer