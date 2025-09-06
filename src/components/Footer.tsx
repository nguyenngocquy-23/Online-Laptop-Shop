import React from "react";
import styles from "../styles/footer.module.css";
import { useDispatch } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { AppDispatch } from "../redux/Store";
import { Link as ScrollLink } from "react-scroll";

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();

  const handleContactClick = (field: string) => {
    if (location.pathname !== "/") {
      navigate(`/#${field}`); // chuyển về trang Home kèm hash
    } else {
      const el = document.getElementById(field);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerText}>
        Cảm ơn bạn đã ghé thăm cửa hàng laptop của chúng tôi. Hy vọng bạn đã tìm
        được sản phẩm mong muốn!
      </div>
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
          <Link to={"/cart"} className={styles.navLink}>
            Giỏ hàng
          </Link>
        </li>
      </ul>
      <div className={styles.footerCopyright}>
        © {new Date().getFullYear()} SellLaptop. Đã đăng ký bản quyền.
      </div>
    </footer>
  );
};

export default Footer;
