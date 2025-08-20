import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { movieService } from '../../service/movieService';
const MovieDetailPage = () => {
  const { movieId } = useParams();
  const [movieDetail, setMovieDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchMovieDetail = async () => {
    try {
      const res = await movieService.getMovieDetail(movieId);
      console.log("Movie detail:", res);
      setMovieDetail(res.data.content); // tuỳ API bạn trả về
    } catch (error) {
      console.log("error", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovieDetail();
  }, [movieId]);

  if (loading) {
    return <div className="text-center py-10">Đang tải dữ liệu...</div>;
  }

  if (!movieDetail) {
    return <div className="text-center py-10 text-red-500">Không tìm thấy phim</div>;
  }
  const bgUrl = 'https://www.cgv.vn/skin/frontend/cgv/default/images/bg_c_bricks.png';
  return (
    <div
      className="relative min-h-screen bg-no-repeat bg-cover -mt-2 overflow-hidden"
  style={{
    backgroundImage: `linear-gradient(
      rgba(0, 0, 0, 0.3), 
      rgba(0, 0, 0, 0.3)
    ), url(${bgUrl})`,
    backgroundPosition: 'center -950px', // dịch ảnh lên 100px
  }}
    >
      <div className="  max-w-6xl mx-auto my-8 bg-gradient-to-b from-gray-900 to-gray-800 text-white rounded-lg shadow-lg overflow-hidden">
        {/* Heading */}
        <div className="px-6 pt-6">
          <h1 className="text-2xl md:text-3xl font-bold border-b border-gray-700 pb-3">
            Nội Dung Phim
          </h1>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Poster */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <img
              src={movieDetail.hinhAnh}
              alt={movieDetail.tenPhim}
              className="w-64 object-cover rounded-lg shadow-xl border-4 border-yellow-500"
            />
          </div>

          {/* Main info */}
          <div className="md:col-span-8 flex flex-col justify-between">
            {/* Title + Badges */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-wide text-yellow-400">
                {movieDetail.tenPhim?.toUpperCase()}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                {movieDetail.hot && (
                  <span className="px-3 py-1 bg-red-600 text-xs font-semibold rounded-full">
                    Hot
                  </span>
                )}
                {movieDetail.sapChieu && (
                  <span className="px-3 py-1 bg-yellow-400 text-black text-xs font-semibold rounded-full">
                    Sắp chiếu
                  </span>
                )}
                {movieDetail.dangChieu && (
                  <span className="px-3 py-1 bg-green-600 text-xs font-semibold rounded-full">
                    Đang chiếu
                  </span>
                )}

                {/* Rating */}
                <div className="flex items-center gap-2 text-sm ml-2">
                  <div className="bg-black px-2 py-1 rounded font-bold border border-yellow-400">
                    T{Math.min(18, Math.max(6, Math.round(movieDetail.danhGia / 2)))}
                  </div>
                  <div>Đánh giá: {movieDetail.danhGia}/10</div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-4 flex gap-4">
              <a
                href={movieDetail.trailer}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 bg-red-600 hover:bg-red-700 transition rounded-lg shadow-lg font-semibold"
              >
                ▶ Trailer
              </a>
              <button
                type="button"
                onClick={() => alert("Mua vé (demo)")}
                className="inline-flex items-center gap-2 px-5 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition rounded-lg shadow-lg"
              >
                MUA VÉ
              </button>
            </div>

            {/* Info table */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-800 p-4 rounded-lg border border-gray-700">
              <p><span className="font-semibold">Mã phim:</span> {movieDetail.maPhim}</p>
              <p><span className="font-semibold">Nhóm:</span> {movieDetail.maNhom}</p>
              <p><span className="font-semibold">Thể loại:</span> Hành động, Hoạt hình</p>
              <p><span className="font-semibold">Thời lượng:</span> 155 phút</p>
              <p><span className="font-semibold">Ngôn ngữ:</span> Tiếng Nhật - Phụ đề Tiếng Việt & Tiếng Anh</p>
              <p><span className="font-semibold">Khởi chiếu:</span> 15/08/2025</p>
            </div>

            {/* Description */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2 text-yellow-400">Mô tả</h3>
              <p className="text-gray-300 leading-relaxed">{movieDetail.moTa}</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
export default MovieDetailPage;
