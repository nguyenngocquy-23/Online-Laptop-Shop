import React, { useState } from "react";
import styles from "../../styles/login.module.css";
import axios from "axios";
import { API_URLS } from "../../env";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Kiểm tra xem username có phải là email hợp lệ không
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    try{

      const response = await axios.post(
        API_URLS.FORGOT_PASSWORD,
        {
          email: email
        },
        {
          headers: {
            // nếu quên dòng dưới thì sẽ sai
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if(response.data == true){
        Swal.fire({
          title: 'Đổi mật khẩu thành công',
          text: 'Vui lòng kiểm tra email để nhận mật khẩu mới',
          icon: 'success',
        })
        navigate("/login");
      }else{
        Swal.fire({
          title: 'Đổi mật khẩu thất bại',
          text: 'Vui lòng kiểm tra email hoặc thử lại sau',
          icon: 'error',
        })
        return;
      }
    } catch (err : any){
      Swal.fire({
          title: 'Đổi mật khẩu thất bại',
          text: 'Vui lòng kiểm tra email hoặc thử lại sau',
          icon: 'error',
        })
    }
  };

  return (
    <div className={styles["auth-container"]}>
      <div className={styles.background}></div>
      <div className={styles.content}>
        <h2>Quên mật khẩu</h2>
        <form onSubmit={handleSubmit} className={styles["auth-form"]}>
          <input
            type="email"
            placeholder="Tài khoản email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className={styles.submitBtn}>Gửi</button>
        </form>
        <p>
          Đã nhớ mật khẩu? <a href="/login">Đăng nhập</a>
        </p>
      </div>
    </div>
  );
}
