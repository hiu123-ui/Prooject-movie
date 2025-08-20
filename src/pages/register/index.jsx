// register/index.jsx
import React, { useState } from "react";
import { Button, Form, Input, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { userService } from "../../service/userservice";
import { useDispatch } from "react-redux";
import { setInfoUser } from "../../stores/user";
import { keylocalstored, localStored } from "../../util/localStorage";

const RegisterPage = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleRegister = async (values) => {
    try {
      setLoading(true);
      
      // Chuẩn bị dữ liệu gửi đi theo cấu trúc backend yêu cầu
      const registerData = {
        taiKhoan: values.taiKhoan,
        matKhau: values.matKhau,
        email: values.email,
        soDt: values.soDt || "",
        maNhom: "GP01", // Sử dụng mã nhóm cố định GP01
        hoTen: values.hoTen
      };
      
      console.log("Dữ liệu đăng ký:", registerData);
      
      // Gọi API đăng ký
      const response = await userService.register(registerData);
      console.log("Kết quả đăng ký:", response);
      
      // Hiển thị thông báo thành công
      message.success("Đăng ký thành công!");
      
      // Chuyển hướng đến trang đăng nhập với thông tin tài khoản và mật khẩu
      setTimeout(() => {
        navigate("/login", { 
          state: { 
            taiKhoan: values.taiKhoan, 
            matKhau: values.matKhau 
          } 
        });
      }, 1000);
    } catch (error) {
      console.error("Lỗi đăng ký:", error);
      
      // Hiển thị thông báo lỗi chi tiết
      if (error.response) {
        const errorMessage = error.response.data?.content || "Đăng ký thất bại. Vui lòng thử lại!";
        message.error(errorMessage);
        console.log("Chi tiết lỗi:", error.response.data);
      } else {
        message.error("Đăng ký thất bại. Vui lòng thử lại!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen w-screen flex justify-center items-center bg-[url('https://www.cgv.vn/skin/frontend/cgv/default/images/bg_c_bricks.png')] bg-cover bg-center"
    >
      <div style={{ background: "#fff", padding: 30, borderRadius: 10, width: 400 }}>
        <h2 className="text-center font-bold text-3xl text-black-500 mb-5 uppercase tracking-wide">
          Đăng ký
        </h2>

        <Form layout="vertical" onFinish={handleRegister}>
          <Form.Item
            label="Tài khoản"
            name="taiKhoan"
            rules={[{ required: true, message: "Vui lòng nhập tài khoản!" }]}
          >
            <Input placeholder="Nhập tài khoản" />
          </Form.Item>
          <Form.Item
            label="Họ và tên"
            name="hoTen"
            rules={[{ required: true, message: "Vui lòng nhập họ tên!" }]}
          >
            <Input placeholder="Nhập họ tên" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Vui lòng nhập email!" },
              { type: "email", message: "Email không hợp lệ!" }
            ]}
          >
            <Input placeholder="Nhập email" />
          </Form.Item>
          <Form.Item
            label="Số điện thoại"
            name="soDt"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
          >
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
          <Form.Item
            label="Mật khẩu"
            name="matKhau"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>
          <Form.Item
            label="Xác nhận mật khẩu"
            name="confirmPassword"
            dependencies={["matKhau"]}
            rules={[
              { required: true, message: "Vui lòng nhập lại mật khẩu!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("matKhau") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Mật khẩu không khớp!"));
                },
              }),
            ]}
          >
            <Input.Password placeholder="Nhập lại mật khẩu" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Đăng ký
            </Button>
          </Form.Item>
        </Form>
        <p className="text-center hover:underline hover:text-blue-500 transition-colors duration-200"
        >
           <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;