import React, { useEffect, useState } from "react";
import { FaBars, FaCartPlus, FaUser } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { logoutUser } from "../../redux/slices/AuthSlice";
import { fetchCartItems } from "../../redux/slices/DataSlice";
import { AppDispatch, RootState } from "../../redux/Store";
import styles from "../../styles/nav.module.css";

const Navbar: React.FC = () => {
  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const cartItems = useSelector((state: RootState) => state.data.cartItems);

  const [isShow, setIsShow] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchCartItems());
  }, [dispatch]);

  const handleContactClick = (field: string) => {
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${field}`); // chuyển về trang Home kèm hash
    } else {
      const el = document.getElementById(field);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className={styles.navbar} id="mainNav">
      <div className={styles.container}>
        <a className={styles.navbarBrand} href="/">
          Logo
        </a>
        <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
          <FaBars />
        </button>
        <div
          className={`${styles.navbarCollapse} ${isOpen ? styles.open : ""}`}
        >
          <ul className={styles.navList}>
            <li className={styles.navItem}>
              <ScrollLink
                to="new-products"
                smooth={true}
                duration={500}
                offset={-50} // nếu bạn có header cố định
                className={styles.navLink}
                onClick={() => handleContactClick("new-products")}
              >
                Sản phẩm
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <a className={styles.navLink} href="#blog">
                Bài viết
              </a>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="about"
                smooth={true}
                duration={500}
                offset={-50} // nếu bạn có header cố định
                className={styles.navLink}
                onClick={() => handleContactClick("about")}
              >
                Về chúng tôi
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              <ScrollLink
                to="contact"
                smooth={true}
                duration={500}
                offset={-50} // nếu bạn có header cố định
                className={styles.navLink}
                onClick={() => handleContactClick("contact")}
              >
                Liên hệ
              </ScrollLink>
            </li>
            <li className={styles.navItem}>
              {cartItems.length > 0 ? (
                <span className={styles.numCartItem}>{cartItems.length}</span>
              ) : (
                ""
              )}
              <Link to={"/cart"} className={styles.navLink}>
                <FaCartPlus />
              </Link>
            </li>
            <li className={`${styles.navItem} ${styles.loginBtn}`}>
              {user ? (
                <div
                  className={`${styles.userDropdown} ${
                    isShow ? styles.show : ""
                  }`}
                  onClick={() => {
                    setIsShow((pre) => !pre);
                  }}
                >
                  <a className={styles.navLink}>
                    <FaUser className={styles.icon} />
                    {user.data.username}
                  </a>
                  <div className={styles.dropdown}>
                    <div className={styles.menu}>
                      <a href="/profile">Tài khoản</a>
                      <button
                        className={styles.logoutBtn}
                        onClick={() => handleLogout()}
                      >
                        Đăng xuất
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <a className={styles.navLink} href="/login">
                  Đăng nhập
                </a>
              )}
            </li>
          </ul>
          {/* <button className={styles.button}>
            <i className="bi-chat-text-fill"></i>
            <span className={styles.feedbackText}>Send Feedback</span>
          </button> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
