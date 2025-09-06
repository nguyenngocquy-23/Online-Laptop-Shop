import { useDispatch } from "react-redux";
import Chat from "../Chat";
import Footer from "../Footer";
import Header from "../Header";
import AboutUs from "./About";
import Contact from "./Contact";
import Features from "./Feature";
import Navbar from "./Nav";
import { fetchCartItems, fetchProducts } from "../../redux/slices/DataSlice";
import { useEffect } from "react";
import { AppDispatch } from "../../redux/Store";
import { useLocation } from "react-router-dom";
import ScrollOnTop from "../common/ScrollOnTop";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCartItems());
  }, [dispatch]);
  
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1); // bỏ dấu #
      const el = document.getElementById(id);
      if (el) {
        // delay 100ms để đảm bảo DOM sẵn sàng
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="App">
      <Header />
      <Features />
      <AboutUs />
      <Contact />
      <Chat />
      <ScrollOnTop/>
    </div>
  );
};

export default Home;
