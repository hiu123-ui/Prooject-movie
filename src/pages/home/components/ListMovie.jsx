import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setListMovieAction } from '../../../stores/movie';
import { movieService } from '../../../service/movieService.js';
import { Card } from 'antd';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useNavigate } from 'react-router-dom';

const ListMovie = () => {

    const dispatch = useDispatch();

    const listMovie = useSelector((state) => state.MovieSlice.listMovie);
    console.log("listMovie", listMovie);

    const navigate = useNavigate();
    //navigate dung de chuyen trang

    const { Meta } = Card;
    //SỬ LÝ API
    const fetchListMovie = async () => {
        try {
            // Gọi API để lấy danh sách phim
            // Ví dụ: axios.get('/api/movies')
            // Sau đó cập nhật state với danh sách phim
            // const responsive = await axios.get("https://movienew.cybersoft.edu.vn/api/QuanLyPhim/LayDanhSachPhim?maNhom=GP01",
            //     {
            //         headers: {
            //             TokenCybersoft:
            //                 "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0ZW5Mb3AiOiJCb290Y2FtcCA4NSIsIkhldEhhblN0cmluZyI6IjExLzAyLzIwMjYiLCJIZXRIYW5UaW1lIjoiMTc3MDc2ODAwMDAwMCIsIm5iZiI6MTc0MzAxMjAwMCwiZXhwIjoxNzcwOTE5MjAwfQ._5a1o_PuNL8CuHuGdsi1TABKYJwuMsnG5uSKAILfaY8",
            //         },
            //     });
            // console.log("responsive", responsive);
            // const responsive = await axiosCustom.get("/QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
            const responsive = await movieService.getListMovie();
            dispatch(setListMovieAction(responsive.data.content));
        } catch (error) {
            console.error("Error fetching movie list:", error);
        }
    }
    useEffect(() => {
        fetchListMovie();
    }, []);

    const handleMovieDetail = (movieId) => {
        navigate(`/detail/${movieId}`)
    }
    return (
        <div className="px-6 py-10 bg-transparent">
            <div className="container mx-auto">
                {/* Tiêu đề */}
                <div className="flex items-center justify-center mb-10">
                    <h2 className="text-4xl font-extrabold text-gray-800 uppercase tracking-widest border-b-4 border-gray-300 pb-2">
                        🎬 Danh Sách Phim
                    </h2>
                </div>

                {/* Swiper */}
                <div className="max-w-7xl mx-auto px-4">
                    <Swiper
                        slidesPerView={5}   // default
                        spaceBetween={24}
                        autoplay={{ delay: 3000 }}
                        modules={[Pagination, Autoplay]}
                        className="mySwiper"
                        breakpoints={{
                            320: { slidesPerView: 1 },   // Mobile
                            640: { slidesPerView: 2 },   // Tablet nhỏ
                            1024: { slidesPerView: 3 },  // Tablet lớn
                            1280: { slidesPerView: 5 },  // Desktop (giữ nguyên 5)
                        }}
                    >

                        {listMovie.map((movie) => (
                            <SwiperSlide key={movie.maPhim}>
                                <div
                                    onClick={() => handleMovieDetail(movie.maPhim)}
                                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
                                >
                                    {/* Poster */}
                                    <img
                                        src={movie.hinhAnh}
                                        alt={movie.tenPhim}
                                        className="w-full h-[340px] object-cover"
                                    />

                                    {/* Nhãn độ tuổi */}
                                    <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">
                                        T16
                                    </span>

                                    {/* Overlay khi hover */}
                                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <h3 className="text-white font-bold text-lg mb-2 text-center px-2 truncate">
                                            {movie.tenPhim}
                                        </h3>
                                        <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-md hover:from-purple-600 hover:to-pink-500 transition-all">
                                            Xem chi tiết
                                        </button>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </div>


    );
};

export default ListMovie;