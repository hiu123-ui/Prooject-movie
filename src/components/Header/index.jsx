
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setLogout } from '../../stores/user';
const HeaderPage = () => {
  const navigate = useNavigate();
  const { infoUser } = useSelector((state) => state.infoLogin);
  const dispatch = useDispatch();
  const handelLogout = () => {
    dispatch(setLogout());
  }
  return (
    <header className="w-full bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-16">
        {/* Logo / Brand */}
        <div
          className="text-white text-2xl font-bold tracking-wide cursor-pointer hover:text-pink-400 transition"
          onClick={() => navigate("/")}
        >
          🎬 HomePage
        </div>

        {/* User Section */}
        {infoUser ? (
          <div className="flex items-center gap-4 text-white">
            {/* Avatar */}
            <div className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-500 font-bold">
              {infoUser.hoTen?.charAt(0).toUpperCase()}
            </div>
            {/* Name */}
            <span className="font-medium hidden sm:inline">
              {infoUser.hoTen}
            </span>
            {/* Logout Button */}
            <button
              onClick={handelLogout}
              className="bg-pink-500 hover:bg-pink-600 px-4 py-1.5 rounded-lg text-sm font-semibold transition shadow-md"
            >
              Đăng xuất
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="text-white px-6 py-1.5 rounded-md border border-white/30 hover:bg-white/10 transition duration-200"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/register")}
              className="text-black bg-white px-6 py-1.5 rounded-md hover:bg-gray-200 transition duration-200"
            >
              Register
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderPage;
