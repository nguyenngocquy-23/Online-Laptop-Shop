// src/env.ts
// const BASE_DOMAIN = "http://localhost:8080/spring";
// deployment
const BASE_DOMAIN = "https://sell-laptop-production.up.railway.app/spring";

export const API_URLS = {
  BASE: BASE_DOMAIN,
  LOGIN: `${BASE_DOMAIN}/login`,
  REGISTER: `${BASE_DOMAIN}/createUser`,
  USER: `${BASE_DOMAIN}/user`,
  FORGOT_PASSWORD: `${BASE_DOMAIN}/forgotPassword`,
  CHANGE_PROFILE: `${BASE_DOMAIN}/user/updateProfile`,
  CHANGE_PASSWORD: `${BASE_DOMAIN}/user/updatePassword`,

  GET_PRODUCT: `${BASE_DOMAIN}/product/all`,
  ADD_TO_CART: `${BASE_DOMAIN}/cart/addToCart`,
  INCREASE_QUANTITY: `${BASE_DOMAIN}/cart/increaseQuantity`,
  DECREASE_QUANTITY: `${BASE_DOMAIN}/cart/decreaseQuantity`,
  REMOVE_CART_ITEM: `${BASE_DOMAIN}/cart/removeCartItem`,
  CHECKOUT: `${BASE_DOMAIN}/cart/checkout`,

  GET_CART_ITEM: `${BASE_DOMAIN}/cart/getCartItem`,

  GET_INVOICE: `${BASE_DOMAIN}/invoice`,
  CANCEL_INVOICE: `${BASE_DOMAIN}/invoice/cancel`,

  SEND_CONTACT: `${BASE_DOMAIN}/contact/sendContact`,
  // thêm các API khác ở đây
};
