import './App.css';
import CreateAccount from "./components/CreateAccount";
import Login from "./components/login";
import CustomerOnboarding from "./components/customerOnboarding";
import ProductList from './components/productList';
import Product from "./components/customerAndProduct";
import OrderList from "./components/OrderList";
import Home from "./components/Home";
import ProductAdd from "./components/product";
import { Routes, Route, Navigate } from "react-router-dom";
import DetailProduct from './components/detailProduct';
import PlaceOrder from './components/placeOrder'; 
import DashboardSeller from './components/dashboardSeller';
import AdminDashboard from './components/adminDashBoard';
import AllSellers from './components/allSellers';
import ProductStatus from './components/productStauts';
import Orders from './components/orders';
import AddToCart from './components/addToCart';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/CreateAccount" element={<CreateAccount />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/CustomerOnboarding" element={<CustomerOnboarding />} />
        <Route path="/Order" element={<Product />} />
        <Route path="/productList" element={<ProductList />} />
        <Route path="/productAdd" element={<ProductAdd />} />
        <Route path="/orderList" element={<OrderList />} />
        <Route path="/detailProduct/:id" element={<DetailProduct />} />
        <Route path="/placeOrder" element={<PlaceOrder />} />
        <Route path="/sellerDashBoard" element={<DashboardSeller />} />
        <Route path="/adminDashBoard" element={<AdminDashboard />} />
        <Route path="/allSellers" element={<AllSellers />} />
        <Route path="/productStatus" element={<ProductStatus />} />
        <Route path="/allOrders" element={<Orders />} />
        <Route path="/addToCart" element={<AddToCart />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;
