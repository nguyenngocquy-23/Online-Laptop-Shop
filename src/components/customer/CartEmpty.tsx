import React from "react";

const CartEmpty: React.FC = () => {
  return (
    <section style={{ height:'70vh', maxWidth: 600, margin: "auto", padding: 20, display:'flex', flexDirection:"column", justifyContent:"center", alignItems:"center" }}>
      <h2>Giỏ hàng của bạn đang trống</h2>
      <p>Hãy thêm sản phẩm vào giỏ để bắt đầu mua sắm!</p>
      <a href="/products" style={{
        display: "inline-block",
        marginTop: 20,
        padding: "10px 20px",
        backgroundColor: "#007bff",
        color: "#fff",
        textDecoration: "none",
        borderRadius: 4
      }}>
        Xem sản phẩm
      </a>
    </section>
  );
};

export default CartEmpty;
