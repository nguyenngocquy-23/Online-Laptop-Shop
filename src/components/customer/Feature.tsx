// src/components/HomeNewProducts.tsx
import React, { useState } from "react";
import Slider from "react-slick";
import styles from "../../styles/feature.module.css"; // tận dụng CSS nếu muốn
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";
import { FaClover } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";
import { API_URLS } from "../../env";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/Store";
import Swal from "sweetalert2";
import { fetchCartItems } from "../../redux/slices/DataSlice";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { formatVND } from "../../utils/formatPrice";

const PrevArrow = (props: any) => {
  const { className, onClick } = props;
  return (
    <div
      className={className}
      onClick={onClick}
      style={{ left: -30, zIndex: 1 }}
    >
      <FaChevronLeft size={24} color="#000" />
    </div>
  );
};

const NextArrow = (props: any) => {
  const { className, onClick } = props;
  return (
    <div
      className={className}
      onClick={onClick}
      style={{ right: -30, zIndex: 1 }}
    >
      <FaChevronRight size={24} color="#000" />
    </div>
  );
};
const Features: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;

  const products = useSelector((state: RootState) => state.data.products);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    pauseOnHover: true,
    arrows: true,
    rtl: false,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
  };
  const [dragging, setDragging] = useState(false);

  function handleMouseDown() {
    setDragging(false);
  }

  function handleMouseMove() {
    setDragging(true);
  }

  function handleClick(id: any) {
    if (!dragging) {
      navigate(`/product/${id}`);
    }
  }

  const handleAddToCart = async (product: any) => {
    if (!user) {
      Swal.fire({
        position: "center", // góc trên bên phải
        title: "Thất bại",
        text: "Vui lòng đăng nhập để thêm vào giỏ hàng",
        icon: "warning",
        showConfirmButton: true,
      });
      return;
    }
    const response = await axios.post(API_URLS.ADD_TO_CART, {
      userId: user.data.id,
      productId: product.id,
      quantity: 1,
    });
    if (response.data) {
      dispatch(fetchCartItems());
      Swal.fire({
        toast: true,
        position: "top-end", // góc trên bên phải
        icon: "success",
        title: "Thành công",
        text: "Thêm vào giỏ hàng thành công",
        showConfirmButton: false,
        timer: 1000,
        timerProgressBar: true,
      });
    } else {
      Swal.fire({
        toast: true,
        position: "top-end", // góc trên bên phải
        title: "Thất bại",
        text: "Thêm vào giỏ hàng thất bại",
        icon: "error",
        showConfirmButton: false,
        timer: 1000,
        timerProgressBar: true,
      });
    }
    // dispatch(addToCart(product)); // nếu dùng Redux
  };
  const handleAddToWishlist = () => {
    // dispatch(addToCart(product)); // nếu dùng Redux
  };

  return (
    <section className={styles.container} id="new-products">
      <h2 className={styles.title}>Laptop Mới Nhất</h2>
      <Slider {...settings}>
        {products.map((product) => (
          <div
            key={product.id}
            className={styles.featureItem}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onClick={() => handleClick(product.id)}
          >
            <div className={styles.itemInner}>
              <img
                src={product.image}
                alt={product.name}
                className={styles.featureImage}
              />
              <h3 className={styles.featureTitle}>{product.name}</h3>
              <p className={styles.featurePrice}>{formatVND(product.price)}</p>
              <div className={styles.option}>
                <button
                  onClick={() => handleAddToWishlist()}
                  className={styles.btnHeart}
                >
                  <FaHeart />
                </button>
                <button
                  onClick={() => handleAddToCart(product)}
                  className={styles.btnCart}
                >
                  Thêm vào giỏ
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <button
        onClick={() => navigate("/products")}
        style={{
          marginTop: 20,
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: 5,
          cursor: "pointer",
          fontSize: 16,
        }}
      >
        Xem tất cả sản phẩm
      </button>
    </section>
  );
};

export default Features;
