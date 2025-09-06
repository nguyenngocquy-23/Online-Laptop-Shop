import React, { useState } from "react";
import styles from "../../styles/login.module.css"; // import module css
import { API_URLS } from "../../env";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FaEye, FaEyeDropper } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // if (password.length < 6) {N

    try {
      // Dispatch action đăng nhập
      const response = await axios.post(
        API_URLS.LOGIN,
        {
          username: username,
          password: password,
        },
        { withCredentials: true }
      );

      if (response.data) {
        const user = await axios.post(
          API_URLS.USER,
          {},
          {
            headers: {
              Authorization: `Bearer ${response.data.token}`,
            },
            withCredentials: true,
          }
        );
        sessionStorage.setItem("user", JSON.stringify(user));
        sessionStorage.setItem("token", response.data.token);

        if (user.data.roles[0].name == "USER") {
          navigate("/"); // Điều hướng về trang chính sau khi đăng nhập thành công
        } else if (user.data.roles[0].name == "ADMIN") {
          console.log("user.data.roles..", user.data.roles[0].name);
          navigate("/admin"); // Điều hướng về trang admin sau khi đăng nhập thành công
        }
      }
    } catch (err: any) {
      Swal.fire({
        icon: "error",
        title: "Lỗi đăng nhập",
        text: "Tài khoản hoặc mật khẩu không đúng",
        position: "top-end",
        toast: true,
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });
    }
  };

  return (
    <div className={styles["auth-container"]}>
      <div className={styles.background}></div>
      <div className={styles.content}>
        <h2>Đăng nhập</h2>
        <form onSubmit={handleSubmit} className={styles["auth-form"]}>
          <input
            type="text"
            placeholder="Tên tài khoản"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <div className={styles.passwordContainer}>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
            type="button"
              className={styles.showPassword}
              onClick={() => setShowPass((pre) => !pre)}
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <button type="submit" className={styles.submitBtn}>Đăng nhập</button>
        </form>
        <p>
          <a href="/register">Đăng ký</a> tài khoản tại đây?
        </p>
        <p>
          <a href="/forgot-password">Quân mật khẩu</a>
        </p>
      </div>
    </div>
  );
}
