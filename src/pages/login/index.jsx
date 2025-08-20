// login/index.jsx
import React, { useState } from "react";
import { Button, Form, Input, message } from "antd";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { userService } from "../../service/userservice";
import { useDispatch } from "react-redux";
import { setInfoUser } from "../../stores/user";
import { keylocalstored, localStored } from "../../util/localStorage";
import { useEffect } from "react";
import { useSelector } from "react-redux";
const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  // Lấy thông tin tài khoản và mật khẩu từ state (nếu có)
  useEffect(() => {
    if (location.state?.taiKhoan && location.state?.matKhau) {
      form.setFieldsValue({
        taiKhoan: location.state.taiKhoan,
        matKhau: location.state.matKhau
      });
    }
  }, [location.state, form]);

  const handleLogin =async (values) => {
    try {
        console.log("Dữ liệu gửi đi:", values); // log khi submit
        const responLogin= await userService.login(values);
        console.log("login",responLogin);

        const infoUser=responLogin.data.content;
        //LUU THONG TIN USER VAO REDUX
        dispatch(setInfoUser(infoUser));

        //LUU THONG TIN USER VAO LOCALSTORAGE
        localStored.set(keylocalstored.INFO_USER,infoUser);
        navigate("/");
      } catch (error) {
        console.log("error",error);
      }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      message.success("Đăng nhập thành công!");
    }, 1000);


  };

  
  return (
    <div
      className="h-screen w-screen flex justify-center items-center bg-[url('https://www.cgv.vn/skin/frontend/cgv/default/images/bg_c_bricks.png')] bg-cover bg-center"
    >
      <div style={{ background: "#fff", padding: 30, borderRadius: 10, width: 400 }}>
        <h2 className="text-center font-bold text-3xl text-black-500 mb-5 uppercase tracking-wide">
          Đăng nhập</h2>
        <Form 
          form={form}
          layout="vertical" 
          onFinish={handleLogin}
        >
          <Form.Item
            label="Email"
            name="taiKhoan"
            rules={[{ required: true, message: "Vui lòng nhập email!" }]}
          >
            <Input placeholder="Nhập email" />
          </Form.Item>
          <Form.Item
            label="Mật khẩu"
            name="matKhau"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password placeholder="Nhập mật khẩu" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
        <p className="text-center">

          <Link
            to="/register"
            className="hover:underline hover:text-blue-500 transition-colors duration-200"
          >
            Đăng ký
          </Link>
        </p>

      </div>
    </div>
  );
};

export default LoginPage;
