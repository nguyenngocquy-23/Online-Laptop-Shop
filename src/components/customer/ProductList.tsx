// src/pages/ProductList.tsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../../redux/Store";
import { formatVND } from "../../utils/formatPrice";
import styles from "../../styles/productList.module.css";
import { FaCartPlus, FaHeartBroken, FaRegHeart } from "react-icons/fa";
import { FaClover, FaHeartCircleBolt } from "react-icons/fa6";
import Swal from "sweetalert2";
import axios from "axios";
import { API_URLS } from "../../env";
import { fetchCartItems, fetchProducts } from "../../redux/slices/DataSlice";

const ProductList: React.FC = () => {
  const navigate = useNavigate();
  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  const products = useSelector((state: RootState) => state.data.products);
  if (!products) {
    return null;
  }

  const handleAddToCart = async (product: any) => {
    if (product.available == 0) {
      Swal.fire({
        icon: "error",
        title: "Hết hàng",
        text: "Hiện sản phẩm đã hết hàng. Vui lòng quay lại sau.",
      });
      return;
    }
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
    <div className={styles.container}>
      <h1 className={styles.title}>Danh sách tất cả Laptop</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <img src={product.image} alt={product.name} />
            <div className={styles.info}>
              <h3 onClick={() => navigate(`/product/${product.id}`)}>
                {product.name}
              </h3>
              <p>${formatVND(product.price)}</p>
            </div>
            <div className={styles.actions}>
              <button
                className={styles.heartBtn}
                onClick={(e) => {
                  e.stopPropagation();
                  // handleAddToFavorites(product.id);
                }}
              >
                <FaRegHeart />
              </button>
              <button
                className={styles.cartBtn}
                disabled={product.available == 0 ? true : false}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
              >
                {product.available == 0 ? <p style={{fontSize:'15px', fontWeight:'700'}}>Hết hàng</p> : <FaCartPlus />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
