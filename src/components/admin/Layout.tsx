import { useState, useEffect, createContext, useContext } from "react";
import { FaHome, FaSearch, FaUserCog } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaBell, FaMessage } from "react-icons/fa6";
import styles from "../../styles/admin/layout.module.css";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../redux/Store";
import { logoutUser } from "../../redux/slices/AuthSlice";
import Sidebar from "./Sidebar";

const Layout = () => {
  const currentUserJson = sessionStorage.getItem("user");
  const currentUser = currentUserJson ? JSON.parse(currentUserJson) : null;

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

//   useEffect(() => 
//   }, [dispatch]);

//   useEffect(() => {
//     const token = sessionStorage.getItem("token");
//     if (token) {
//       scheduleTokenRefresh(token, dispatch);
//     }
//   }, []);

  const currentStep = useSelector((state: RootState) => state.step.currentStep);
  const [isOptionFullScreen, setIsOptionFullScreen] = useState(true);

  useEffect(() => {
    if (currentStep === 2 || currentStep === 3) {
      setIsOptionFullScreen(false);
    } else {
      setIsOptionFullScreen(true);
    }
  }, [currentStep]);
  return (
    <div className={styles.container}>
      {/* Sidebar */}
      {isOptionFullScreen && currentUser && (
        <Sidebar isOpenSidebar={true} currentUser={currentUser} />
      )}
      {/* Main Content */}
      <main className={styles.main_contain}>
        {isOptionFullScreen && (
          <header className={styles.header}>
            <div className={styles.extension}>
              <input
                className={styles.input_search}
                type="text"
                placeholder="Search..."
              />
              <div className={styles.sub_extension}>
                <FaSearch />
              </div>
              <div className={styles.sub_extension}>
                <FaBell />
              </div>
              <div className={styles.sub_extension}>
                <FaMessage />
              </div>
            </div>
          </header>
        )}
        <section className={styles.content}>
          <Outlet />
        </section>
      </main>
    </div>
  );
};

export default Layout;
