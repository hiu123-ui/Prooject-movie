import {axiosCustom} from './config.js';

export const movieService={
    
    getListMovie: async () => {
    return axiosCustom.get("/QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
    },

     getBannerMovie: async () => {
    return axiosCustom.get("QuanLyPhim/LayDanhSachBanner");
    },

    getMovieDetail:async (movieId)=>{
        return axiosCustom.get(`/QuanLyPhim/LayThongTinPhim?MaPhim=${movieId}`);
    }, 

   
}