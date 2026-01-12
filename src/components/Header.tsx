import React, { useEffect, useState } from "react";
import { FaX } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import styles from "../styles/header.module.css";
import ModelCanvas from "./customer/ModelCanvas";

const Header: React.FC = () => {
  const userJson = sessionStorage.getItem("user");
  const user = userJson ? JSON.parse(userJson) : null;
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOpenModel, setIsOpenModel] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggedIn(!!user);
  }, [user]);

  const handleExplore = () => {
    if (isLoggedIn) {
      navigate("/products");
    } else {
      navigate("/login");
    }
  };

  const handleOpenModel = () => {
    // if (isLoggedIn) {
    setIsOpenModel(true);
    // } else {
    //   navigate("/login");
    // }
  };

  return (
    <header className={styles.header}>
      <video autoPlay loop muted playsInline className={styles.videoBackground}>
        <source src="/header-background.mp4" type="video/mp4" />
        Trình duyệt của bạn không hỗ trợ video.
      </video>
      {isOpenModel ? (
        <div className={styles.modelContainer}>
          <button
            className={styles.closeModelBtn}
            title="Thoát"
            onClick={() => setIsOpenModel(false)}
          >
            <FaX />
          </button>
          <ModelCanvas />
        </div>
      ) : (
        ""
      )}
      <div className={styles.headerContent}>
        <h1 className={styles.title}>Chào mừng đến với SellLap</h1>
        <p className={styles.subtitle}>
          Ở đây bạn có thể thoải mái khám phá và tìm kiếm những sản phẩm laptop
          chất lượng.
        </p>
        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button className={styles.ctaButton} onClick={handleExplore}>
            Khám phá ngay
          </button>
          <button className={styles.ctaButton} onClick={handleOpenModel}>
            Mô hình 3D
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
