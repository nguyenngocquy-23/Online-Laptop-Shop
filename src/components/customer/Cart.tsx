import React, { useEffect, useState } from "react";
import styles from "../../styles/cart.module.css";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/Store";
import { formatVND } from "../../utils/formatPrice";
import CartEmpty from "./CartEmpty";
import axios from "axios";
import { API_URLS } from "../../env";
import {
  decreaseQuantityLocally,
  deleteItemLocally,
  fetchCartItems,
  fetchProducts,
  increaseQuantityLocally,
} from "../../redux/slices/DataSlice";
import {
  FaAngleDoubleRight,
  FaAngleLeft,
  FaAngleRight,
  FaTrash,
} from "react-icons/fa";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
const Cart = () => {
  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const cartItems = useSelector((state: RootState) => state.data.cartItems);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    note: "",
  });
  if (!cartItems || cartItems.length === 0) {
    return <CartEmpty />;
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleIncrease = async (cartItemId: number, available: number) => {
    if (available > 0) {
      dispatch(increaseQuantityLocally(cartItemId));

      const response = await axios.post(API_URLS.INCREASE_QUANTITY, {
        cartItemId: cartItemId,
      });

      if (!response.data) {
        Swal.fire({
          icon: "error",
          title: "Hết hàng",
          text: "Hiện sản phẩm đã hết hàng. Vui lòng quay lại sau.",
        });
        dispatch(decreaseQuantityLocally(cartItemId));
        return;
      }
      dispatch(fetchCartItems());
      dispatch(fetchProducts());
    } else {
      Swal.fire({
        icon: "error",
        title: "Hết hàng",
        text: "Hiện sản phẩm đã hết hàng. Vui lòng quay lại sau.",
      });
    }
  };

  const handleDecrease = async (cartItemId: number, quantity: number) => {
    if (quantity > 1) {
      dispatch(decreaseQuantityLocally(cartItemId));

      const response = await axios.post(API_URLS.DECREASE_QUANTITY, {
        cartItemId: cartItemId,
      });
      if (!response.data) {
        dispatch(increaseQuantityLocally(cartItemId));
        return;
      }
      dispatch(fetchCartItems());
      dispatch(fetchProducts());
    }
  };

  const handleDelete = async (cartItemId: number) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will not be able to recover this item!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteItemLocally(cartItemId));

        axios.post(API_URLS.REMOVE_CART_ITEM, {
          cartItemId: cartItemId,
        });
      }
    });
  };

  const shippingFee = 30000;
  const grandTotal = total + shippingFee;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async () => {
    const isFormValid = () =>
      Object.values(formData).every((val) => val.trim() !== "");
    if (!isFormValid()) {
      return Swal.fire({
        title: "Lỗi",
        text: "Vui lòng điền thông tin người nhận!",
        icon: "warning",
      });
    }
    const response = await axios.post(API_URLS.CHECKOUT, {
      userId: user.data.id,
      shippingFee: shippingFee,
      fullName: formData.name,
      address: formData.address,
      phoneNumber: formData.phone,
      email: formData.email,
      paymentMethod: paymentMethod,
    });

    if (response.data) {
      Swal.fire({
        icon: "success",
        title: "Thanh toán thành công",
        text: "Bạn đã thanh toán thành công!",
        timer: 2000,
        toast: true,
        showConfirmButton: false,
      });
      dispatch(fetchCartItems());
    } else {
      Swal.fire({
        icon: "error",
        title: "Lỗi thanh toán",
        text: "Xin lỗi, thanh toán không thành công!",
        timer: 2000,
      });
    }
  };

  return (
    <div className={styles.container}>
      <section className={styles.cartContainer}>
        <h2 className={styles.title}>Giỏ hàng</h2>
        {cartItems.map((item) => (
          <div key={item.id} className={styles.item}>
            <img
              src={item.product.image}
              alt={item.product.name}
              className={styles.image}
            />
            <div className={styles.info}>
              <span className={styles.itemName}>{item.product.name}</span>
              {formatVND(item.product.price)}
            </div>
            <div className={styles.feature}>
              <button
                title={item.quantity <= 1 ? "Không giảm được" : "Giảm"}
                disabled={item.quantity <= 1 ? true : false}
                onClick={() => handleDecrease(item.id, item.quantity)}
              >
                -
              </button>
              <p>{item.quantity}</p>
              <button
                title={item.product.available == 0 ? "Hết hàng" : "Tăng"}
                disabled={item.product.available == 0 ? true : false}
                onClick={() => handleIncrease(item.id, item.product.available)}
              >
                +
              </button>
              <button
                className={styles.removeBtn}
                title="Xóa"
                onClick={() => handleDelete(item.id)}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
        <div>
          <button
            className={styles.backBtn}
            onClick={() => {
              navigate("/products");
            }}
          >
            <FaAngleLeft /> Tiếp tục mua sắm
          </button>
        </div>
      </section>
      <section className={styles.checkoutContainer}>
        <div className={styles.paymentMethods}>
          <label>Phương thức thanh toán</label>
          <div className={styles.methodContainer}>
            <label
              className={`${styles.method} ${
                paymentMethod === "cod" ? styles.checked : ""
              }`}
            >
              <div
                className={styles.background}
                style={{ background: "url(/cod.png)" }}
              />
              <input
                type="radio"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
              />
              {/* Thanh toán khi nhận hàng (COD) */}
            </label>
            <label
              className={`${styles.method} ${
                paymentMethod === "bank" ? styles.checked : ""
              }`}
            >
              <div
                className={styles.background}
                style={{ background: "url(/vnpay.png)" }}
              />
              <input
                type="radio"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={() => setPaymentMethod("bank")}
              />
              {/* Chuyển khoản ngân hàng */}
            </label>
          </div>
        </div>
        <div className={styles.formGroup}>
          <label>Thông tin nhận hàng</label>
          <input
            name="name"
            placeholder="Họ tên người nhận"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <input
            name="email"
            placeholder="Tài khoản email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <input
            name="phone"
            placeholder="Số điện thoại nhận hàng"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <input
            name="address"
            placeholder="Địa chỉ nhận hàng"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <textarea
            name="note"
            placeholder="Ghi chú"
            value={formData.note}
            maxLength={100}
            style={{ resize: "none" }}
            onChange={handleChange}
          />
        </div>

        <div className={styles.totalRow}>
          <span>Phí ship:</span>
          <strong>{shippingFee.toLocaleString()}₫</strong>
        </div>
        <div className={styles.totalRow}>
          <span>Tổng cộng:</span>
          <strong>{grandTotal.toLocaleString()}₫</strong>
        </div>
        <button className={styles.checkoutBtn} onClick={handleCheckout}>
          <div className={styles.total}>{formatVND(total)}</div>
          <span style={{ display: "flex", alignItems: "center" }}>
            Thanh toán{" "}
            <FaAngleDoubleRight
              style={{ marginLeft: "5px", fontSize: "25px" }}
            />
          </span>
        </button>
      </section>
    </div>
  );
};

export default Cart;
