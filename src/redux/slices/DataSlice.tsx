import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { API_URLS } from "../../env";

interface DataState {
  users: any[];
  products: any[];
  cartItems: any[];
  invoices: any[];
  messages: any[];
  status: "idle" | "loading" | "succeeded" | "failed";
}

const initialState: DataState = {
  users: [],
  products: [],
  cartItems: [],
  invoices: [],
  messages: [],
  status: "idle",
};

// Fetch users
export const fetchUsers = createAsyncThunk(
  "data/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:8080/api/user", {
        headers: { Authorization: sessionStorage.getItem("token") },
      });
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Lấy danh sách người dùng thất bại. Vui lòng kiểm tra lại."
      );
    }
  }
);

// Fetch products for customer
export const fetchProducts = createAsyncThunk(
  "data/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URLS.GET_PRODUCT);
      console.log("response..", response.data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Lấy danh sản phẩm dùng thất bại. Vui lòng kiểm tra lại."
      );
    }
  }
);

// Fetch products for customer
export const fetchCartItems = createAsyncThunk(
  "data/fetchCartItems",
  async (_, { rejectWithValue }) => {
    try {
      const user = JSON.parse(sessionStorage.getItem("user") ?? "null");
      const response = await axios.post(
        API_URLS.GET_CART_ITEM,
        { userId: user.data.id },
        {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        }
      );
      console.log("response..", response.data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Lấy cart thất bại. Vui lòng kiểm tra lại."
      );
    }
  }
);


// Fetch invoices for customer
export const fetchInvoices = createAsyncThunk(
  "data/fetchInvoices",
  async (_, { rejectWithValue }) => {
    try {
      const user = JSON.parse(sessionStorage.getItem("user") ?? "null");
      const response = await axios.post(
        API_URLS.GET_INVOICE,
        { userId: user.data.id },
      );
      console.log("response..", response.data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Lấy cart thất bại. Vui lòng kiểm tra lại."
      );
    }
  }
);

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    increaseQuantityLocally: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantityLocally: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    deleteItemLocally: (state, action) => {
      state.cartItems = state.cartItems.filter((i) => i.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = "failed";
      })

      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = "failed";
      })
      
      .addCase(fetchInvoices.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.invoices = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state) => {
        state.status = "failed";
      })

      .addCase(fetchCartItems.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cartItems = action.payload;
      })
      .addCase(fetchCartItems.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const {
  increaseQuantityLocally,
  decreaseQuantityLocally,
  deleteItemLocally,
} = dataSlice.actions;
export default dataSlice.reducer;
