import React, { use, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBannerMovieAction } from '../../../stores/movie';
import { movieService } from '../../../service/movieService.js';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import 'swiper/css';
import 'swiper/css/navigation';
import axios from 'axios';

const CarouselMovie = () => {
    const dispatch = useDispatch();
    const bannerMovie = useSelector((state) => state.MovieSlice.bannerMovie);
    console.log("bannerMovie", bannerMovie);

    const navigate = useNavigate();
    const fetchBannerMovie = async () => {
        try {
            const responsiveBannermovie= await axios.get("https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachBanner",
                {
                    headers:{
                        TokenCybersoft:
                            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA4NSIsIkhldEhhblN0cmluZyI6IjExLzAyLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc3MDc2ODAwMDAwMCIsIm5iZiI6MTc0MzAxMjAwMCwiZXhwIjoxNzcwOTE5MjAwfQ._5a1o_PuNL8CuHuGdsi1TABKYJwuMsnG5uSKAILfaY8",
                    }
                }
            )
            console.log("responsiveBannermovie", responsiveBannermovie);
            dispatch(setBannerMovieAction(responsiveBannermovie.data.content));
        } catch (error) {
            console.error("Failed to fetch banner movie:", error);
        }
    }

    useEffect(() => {
        fetchBannerMovie();
    }, []);

    const handleMovieDetail = (movieId) => {
        navigate(`/detail/${movieId}`)
    }
    return (
        <div className="w-full bg-black">
            <div className="max-w-7xl mx-auto">
                <Swiper
                    slidesPerView={1}
                    spaceBetween={0}
                    navigation={true}
                    autoplay={{ delay: 5000 }}
                    loop={true}
                    modules={[Navigation, Autoplay]}
                    className="mySwiper"
                >
                    {bannerMovie.slice(0, 2).map((movie) => (
                        <SwiperSlide key={movie.maPhim}>
                            <div className="relative w-full h-[400px] sm:h-[500px] md:h-[650px] lg:h-[800px] rounded-lg overflow-hidden">
                                {/* Background */}
                                <img
                                    src={movie.hinhAnh}
                                    alt={movie.tenPhim}
                                    className="absolute top-0 left-0 w-full h-full object-cover"
                                />
                                {/* Overlay gradient */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

                                {/* Content */}
                                <div className="relative z-10 h-full flex items-center px-6 md:px-16 lg:px-20 text-white">
                                    <div className="max-w-xl">
                                        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 drop-shadow-xl">
                                            {movie.tenPhim}
                                        </h2>
                                        <p className="text-sm sm:text-base md:text-lg mb-6 line-clamp-3 text-gray-200">
                                            {movie.moTa}
                                        </p>
                                        <div  onClick={() => handleMovieDetail(movie.maPhim)} className="flex gap-4">
                                            <button className="bg-red-600 hover:bg-red-700 transition px-6 py-2 rounded-lg text-white font-semibold shadow-lg">
                                                Xem chi tiết
                                            </button>
                                            <button className="bg-white hover:bg-gray-200 transition text-black px-6 py-2 rounded-lg font-semibold shadow-lg">
                                                Mua vé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>

    );
};

export default CarouselMovie;
