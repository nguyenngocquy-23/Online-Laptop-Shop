import React, { useState } from "react";
import styles from "../../styles/login.module.css";
import { API_URLS } from "../../env";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaEyeSlash, FaEye } from "react-icons/fa6";

export default function Register() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    // Kiểm tra xem username có phải là email hợp lệ không
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (username.trim() == "") {
      alert("Please enter a valid username.");
      return;
    }

    // Kiểm tra xem password có ít nhất 6 ký tự không
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    // Kiểm tra xem password và confirmPassword có khớp không
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const response = await axios.post(
      API_URLS.REGISTER,
      {
        email: email,
        username: username,
        password: password,
      },
      {
        headers: {
          // nếu quên dòng dưới thì sẽ sai
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );

    if (response.data) {
      navigate("/verify", { state: { userId: response.data.id } });
    }
  };

  return (
    <div className={styles["auth-container"]}>
      <div className={styles.background}></div>
      <div className={styles.content}>
        <h2>Đăng ký</h2>
        <form onSubmit={handleSubmit} className={styles["auth-form"]}>
          <input
            type="email"
            placeholder="Tài khoản email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Tên tài khoản"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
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
          <input
            type={showPass ? "text" : "password"}
            placeholder="Xác nhận Mật khẩu"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" className={styles.submitBtn}>
            Đăng ký
          </button>
        </form>
        <p>
          <a href="/login">Đăng nhập</a> khi đã có tài khoản
        </p>
      </div>
    </div>
  );
}
