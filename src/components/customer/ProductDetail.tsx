// src/pages/ProductDetails.tsx
import React, { useEffect } from "react";
import styles from "../../styles/detail.module.css";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { AppDispatch, RootState } from "../../redux/Store";
import { formatVND } from "../../utils/formatPrice";
import { fetchProducts } from "../../redux/slices/DataSlice";

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);
  const products = useSelector((state: RootState) => state.data.products);
  if (!products) {
    return null;
  }
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div style={{ padding: 20, marginTop: "4rem" }}>
        Không tìm thấy sản phẩm.
      </div>
    );
  }
  
  return (
    <div className={styles.productDetailContainer}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Quay lại
      </button>
      <div className={styles.productContent}>
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.name}
            className={styles.productImage}
          />
        </div>
        <div className={styles.infoWrapper}>
          <h1 className={styles.productName}>{product.name}</h1>
          <p className={styles.productPrice}>${formatVND(product.price)}</p>
          <p className={styles.productDescription}>{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
