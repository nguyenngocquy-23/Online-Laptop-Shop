import React from "react";
import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import Navbar from "./components/customer/Nav";
import Blog from "./components/customer/Blog";
import Cart from "./components/customer/Cart";
import Contact from "./components/customer/Contact";
import Features from "./components/customer/Feature";
import AboutUs from "./components/customer/About";
import Footer from "./components/Footer";

import { BrowserRouter as Router } from "react-router-dom";
import RouterConfig from "./Route";

function App() {
  return (
    <Router>
      <>
        <RouterConfig />
      </>
    </Router>
  );
}

export default App;
