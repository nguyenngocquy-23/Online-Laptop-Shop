import { Routes, Route } from "react-router-dom";
import ProductList from "./components/customer/ProductList";
import Home from "./components/customer/Home";
import ProductDetails from "./components/customer/ProductDetail";
import Cart from "./components/customer/Cart";
import ForgotPassword from "./components/common/ForgotPasword";
import Login from "./components/common/Login";
import Register from "./components/common/Register";
import Verification from "./components/common/Verifiication";
import Profile from "./components/customer/Profile";
import InvoiceDetail from "./components/customer/InvoiceDetail";
import Layout from "./components/admin/Layout";
import UserLayout from "./components/customer/UserLayout";
import ManageUser from "./components/admin/ManageUser";

function RouterConfig() {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route index element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify" element={<Verification />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/invoice/:id" element={<InvoiceDetail />} />
      </Route>
      {/* admin */}
      <Route path="/admin/" element={<Layout />}>
        <Route index element={<ManageUser />} />
        <Route path="users" element={<ManageUser />} />
      </Route>
    </Routes>
  );
}

export default RouterConfig;
