import { Outlet } from "react-router-dom";
import Navbar from "./Nav";
import Footer from "../Footer";

const UserLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

export default UserLayout;
