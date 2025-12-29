import React, { useEffect, useState } from "react";
import styles from "../../styles/profile.module.css";
import Swal from "sweetalert2";
import { API_URLS } from "../../env";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchInvoices } from "../../redux/slices/DataSlice";
import { AppDispatch, RootState } from "../../redux/Store";
import { useNavigate } from "react-router-dom";
import { formatVND } from "../../utils/formatPrice";
import { FaEyeSlash, FaEye } from "react-icons/fa6";

const Profile = () => {
  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  useEffect(() => {
    if (user) {
      dispatch(fetchInvoices());
    }
  }, [dispatch]);

  useEffect(() => {
    document.body.style.overflowY = "hidden";

    return () => {
      document.body.style.overflowY = "auto";
    };
  }, []);

  const [username, setUsername] = useState(user.data.username || "");
  const [email, setEmail] = useState(user.data.email || "");
  const [phone, setPhone] = useState(user.data.email || "");

  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
      const [showPass, setShowPass] = useState(false);

  const handleChangeProfile = async () => {
    if (username.trim() == "" || email.trim() == "") {
      Swal.fire({
        title: "Lỗi",
        text: "Vui lòng nhập đầy đủ thông tin",
        icon: "error",
      });
      return;
    }
    const response = await axios.post(
      API_URLS.CHANGE_PROFILE,
      {
        userId: user.data.id,
        username: username,
        email: email,
      },
      {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      }
    );
    if (response.data) {
      Swal.fire({
        title: "Thành công",
        text: "Cập nhật thông tin thành công",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Lỗi",
        text: "Cập nhật thông tin thất bại",
        icon: "error",
      });
    }
  };

  const handleChangePassword = async () => {
    if (
      password.trim() == "" ||
      newPassword.trim() == "" ||
      confirmPassword.trim() == ""
    ) {
      Swal.fire({
        title: "Lỗi",
        text: "Vui lòng nhập đầy đủ thông tin",
        icon: "error",
      });
      return;
    }
    if (newPassword.trim() != confirmPassword.trim()) {
      Swal.fire({
        title: "Lỗi",
        text: "Xác nhận mật khẩu lỗi",
        icon: "error",
      });
      return;
    }
    if (newPassword.length < 8) {
      Swal.fire({
        title: "Lỗi",
        text: "Mật khẩu phải trên 8 ký tự",
        icon: "error",
      });
      return;
    }
    const response = await axios.post(
      API_URLS.CHANGE_PASSWORD,
      {
        userId: user.data.id,
        password: password,
        newPassword: newPassword,
      },
      {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      }
    );
    if (response.data) {
      Swal.fire({
        title: "Thành công",
        text: "Đổi mật khẩu thành công",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "Lỗi",
        text: "Đổi mật khẩu thất bại",
        icon: "error",
      });
    }
  };

  const invoices = useSelector((state: RootState) => state.data.invoices);
  if (!invoices) {
    return null;
  }

  return (
    <div className={styles.profile_container}>
      <div className={styles.profile_left}>
        <div className={styles.account_info}>
          <h2 className={styles.title}>Thông tin tài khoản</h2>
          <input
            type="text"
            placeholder="Tên tài khoản"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Số điện thoại"
            value={phone}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button className={styles.button} onClick={handleChangeProfile}>
            Lưu thông tin
          </button>
        </div>
        <div className={styles.change_password}>
          <h2 className={styles.title}>Đổi mật khẩu</h2>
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
            placeholder="Mật khẩu mới"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
          <input
            type={showPass ? "text" : "password"}
            placeholder="Nhập lại mật khẩu mới"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button className={styles.button} onClick={handleChangePassword}>
            Đổi mật khẩu
          </button>
        </div>
      </div>
      <div className={styles.profile_right}>
        <h2 className={styles.title}>Quản lý đơn hàng</h2>
        <select name="" id="">
          <option value="">10 đơn hàng gần nhất</option>
        </select>
        <div className={styles.order_list}>
          {invoices.length > 0 ? (
            invoices.map((invoice) => (
              <div key={invoice.id} className={styles.order_item}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <p>
                    <strong>Mã đơn:</strong> #{invoice.id}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                      className={styles.status}
                      style={{
                        backgroundColor: `${
                          invoice.status === 1
                            ? "lightBlue"
                            : invoice.status === 2
                            ? "orange"
                            : invoice.status === 3
                            ? "green"
                            : "red"
                        }`,
                      }}
                    >
                      {/* {invoice.status} */}
                      {invoice.status === 1
                        ? "Đang xử lý"
                        : invoice.status === 2
                        ? "Đang giao hàng"
                        : invoice.status === 3
                        ? "Đã giao hàng"
                        : "Đã hủy"}
                    </span>
                    <span className={styles.createdAt}>
                      {new Date(invoice.createdAt).toLocaleDateString("vi-VN")}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <button
                    className={styles.button}
                    onClick={() => navigate(`/invoice/${invoice.id}`)}
                  >
                    Xem chi tiết
                  </button>
                  <span>
                    <strong>Đơn giá: </strong>
                    {formatVND(invoice.totalPrice)}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p>Không tìm thấy đơn hàng.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
