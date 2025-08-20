import {axiosCustom} from "./config"

export const userService={
    login : (infoUser) => {
        return axiosCustom.post("/QuanLyNguoiDung/DangNhap",infoUser);
    },
    register : (infoUser) => {
        return axiosCustom.post("/QuanLyNguoiDung/DangKy",infoUser);
    },

}