import React, { useState } from "react";
import styles from "../../styles/contact.module.css"; // nếu bạn dùng CSS module
import axios from "axios";
import { API_URLS } from "../../env";
import Swal from "sweetalert2";

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!name || !email || !message) {
      Swal.fire({
        title: "Lỗi",
        text: "Vui lòng điền đủ thông tin!",
        icon: "error",
      })
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        title: "Lỗi",
        text: "Email không hợp lệ!",
        icon: "error",
      })
      return;
    }

    // 🔥 Gửi dữ liệu về server tại đây
    const respnse = await axios.post(API_URLS.SEND_CONTACT, {
      userId: user ? user.data.id : null,
      name: name,
      email: email,
      message: message,
    });

    if (respnse.data) {
      Swal.fire({
        title: "Gửi thành công",
        text: "Cảm ơn bạn đã liên hệ với chúng tôi!",
        icon: "success",
        timer: 2000,
      })
    } else {
      Swal.fire({
        title: "Gửi thất bại",
        text: "Vui lòng liên hệ lại với chúng tôi sau!",
        icon: "error",
        timer: 2000,
      })
    }
    console.log("Sending...", { name, email, message });

    // Reset form nếu cần
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section className={styles.container} id="contact">
      <h2 className={styles.title}>Liên hệ chúng tôi</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Tài khoản email"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          rows={5}
          placeholder="Nội dung"
          className={styles.textarea}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
        <button type="submit" className={styles.submitBtn}>
          Gửi
        </button>
      </form>
    </section>
  );
};

export default Contact;
