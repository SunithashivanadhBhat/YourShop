import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";




const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Poppins', sans-serif;
    background: #e8e8e8;
    min-height: 100vh;
  }

  .dashboard-wrapper {
    display: flex;
    width: 100%;
    min-height: 100%;
    background: #f0f0f0;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  }

  /* SIDEBAR */
  .sidebar {
    width: 230px;
    background: #f97316;
    display: flex;
    flex-direction: column;
    padding: 0;
    flex-shrink: 0;
  }

  .sidebar-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 22px 20px;
    background: white;
  }

  .logo-icon {
    width: 32px;
    height: 32px;
  }

  .logo-text {
    font-size: 20px;
    font-weight: 700;
    color: #1a1a1a;
  }

  .sidebar-profile {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 18px 20px;
    background: #ea6c10;
    margin-bottom: 8px;
  }

  .profile-avatar {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #ccc;
    overflow: hidden;
    flex-shrink: 0;
    border: 2px solid rgba(255,255,255,0.4);
  }

  .profile-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .profile-avatar-placeholder {
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #d4a04a, #a0522d);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: white;
    font-weight: 600;
  }

  .profile-info .name {
    font-size: 14px;
    font-weight: 600;
    color: white;
  }

  .profile-info .role {
    font-size: 11px;
    color: rgba(255,255,255,0.8);
  }

  .nav-menu {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 8px 0;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 13px 20px;
    cursor: pointer;
    color: rgba(255,255,255,0.85);
    font-size: 14px;
    font-weight: 500;
    transition: background 0.2s;
    position: relative;
  }

  .nav-item:hover {
    background: rgba(255,255,255,0.15);
  }

  .nav-item.active {
    background: rgba(255,255,255,0.2);
    color: white;
  }

  .nav-item .nav-icon {
    width: 20px;
    height: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .nav-item .chevron {
    margin-left: auto;
    font-size: 12px;
    opacity: 0.7;
  }

  .logout-btn {
    margin: 16px 20px 24px;
    background: rgba(255,255,255,0.2);
    border: none;
    border-radius: 25px;
    padding: 10px 20px;
    color: white;
    font-size: 14px;
    font-weight: 500;
    font-family: 'Poppins', sans-serif;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: background 0.2s;
  }

  .logout-btn:hover {
    background: rgba(255,255,255,0.3);
  }

  /* MAIN CONTENT */
  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    background: #f4f4f4;
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 28px;
    background: white;
    border-bottom: 1px solid #eee;
  }

  .topbar-title {
    font-size: 22px;
    font-weight: 700;
    color: #1a1a1a;
  }

  .topbar-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #f5f5f5;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    position: relative;
  }

  .notif-badge {
    position: absolute;
    top: -2px;
    right: -2px;
    width: 16px;
    height: 16px;
    background: #f97316;
    border-radius: 50%;
    font-size: 9px;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
  }
  .nav-link{
  color: white;
    text-decoration: none;
    display: flex;
    flex-direction: row;
  
  }
  .user-avatar-top {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: linear-gradient(135deg, #d4a04a, #a0522d);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
  }

  /* CONTENT AREA */
  .content-area {
    flex: 1;
    padding: 24px 28px;
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 20px;
  }

  .left-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .right-col {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  /* STAT CARDS */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    grid-column: 1 / -1;
  }

  .stat-card {
    background: white;
    border-radius: 14px;
    padding: 16px 18px;
    position: relative;
    overflow: hidden;
  }

  .stat-card::after {
    content: '';
    position: absolute;
    bottom: -10px;
    right: -10px;
    width: 70px;
    height: 50px;
    background: linear-gradient(135deg, #fde8d0, #ffd4b0);
    border-radius: 12px;
    transform: rotate(-10deg);
    opacity: 0.6;
  }

  .stat-icon {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #f97316;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    margin-bottom: 10px;
  }

  .stat-icon.green { background: #22c55e; }
  .stat-icon.blue { background: #3b82f6; }

  .stat-label {
    font-size: 11px;
    color: #888;
    font-weight: 500;
    margin-bottom: 4px;
  }

  .stat-value {
    font-size: 22px;
    font-weight: 700;
    color: #1a1a1a;
  }

  /* ADD PRODUCT FORM */
  .card {
    background: white;
    border-radius: 14px;
    display:flex;
    flex-direction:column;
    padding: 22px;
  }

  .card-title {
    font-size: 16px;
    font-weight: 700;
    color: #1a1a1a;
    margin-bottom: 18px;
  }

  .form-group {
    margin-bottom: 14px;
  }

  .form-label {
    font-size: 12px;
    color: #555;
    font-weight: 500;
    margin-bottom: 6px;
    display: block;
  }

  .form-input {
    width: 100%;
    padding: 9px 12px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    font-size: 13px;
    font-family: 'Poppins', sans-serif;
    color: #333;
    outline: none;
    transition: border-color 0.2s;
  }

  .form-input:focus {
    border-color: #f97316;
  }

  .form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }

  .form-select {
    width: 100%;
    padding: 9px 12px;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    font-size: 13px;
    font-family: 'Poppins', sans-serif;
    color: #333;
    outline: none;
    appearance: none;
    background: white url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23888' viewBox='0 0 16 16'%3E%3Cpath d='M7.247 11.14L2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z'/%3E%3C/svg%3E") no-repeat right 12px center;
    cursor: pointer;
  }

  .dropzone {
    border: 2px dashed #d0d0d0;
    border-radius: 10px;
    padding: 28px;
    text-align: center;
    cursor: pointer;
    background: #fafafa;
    transition: border-color 0.2s;
  }

  .dropzone:hover {
    border-color: #f97316;
  }

  .dropzone-icon {
    font-size: 24px;
    margin-bottom: 6px;
    color: #888;
  }

  .dropzone-text {
    font-size: 13px;
    color: #888;
  }

  .dropzone-text span {
    color: #f97316;
    font-weight: 600;
    cursor: pointer;
  }

  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 12px;
    margin-top: 16px;
  }

  .btn-cancel {
    padding: 9px 22px;
    border: 1.5px solid #d0d0d0;
    border-radius: 8px;
    background: white;
    font-size: 13px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    color: #555;
    cursor: pointer;
    transition: background 0.2s;
  }

  .btn-cancel:hover { background: #f5f5f5; }

  .btn-submit {
    padding: 9px 24px;
    border: none;
    border-radius: 8px;
    background: #f97316;
    font-size: 13px;
    font-family: 'Poppins', sans-serif;
    font-weight: 600;
    color: white;
    cursor: pointer;
    transition: background 0.2s;
  }

  .btn-submit:hover { background: #ea6c10; }

  /* PRODUCTS TABLE */
  .products-table {
    width: 100%;
    border-collapse: collapse;
  }

  .products-table thead tr {
    border-bottom: 1px solid #f0f0f0;
  }

  .products-table th {
    text-align: left;
    font-size: 12px;
    color: #888;
    font-weight: 500;
    padding: 8px 10px;
  }

  .products-table td {
    padding: 10px 10px;
    font-size: 13px;
    color: #333;
    border-bottom: 1px solid #f8f8f8;
  }

  .product-cell {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .product-thumb {
    width: 34px;
    height: 34px;
    border-radius: 8px;
    background: #ffe8d6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    flex-shrink: 0;
  }

  .product-name {
    font-size: 13px;
    font-weight: 500;
    color: #222;
  }

  .badge {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
  }

  .badge-active { background: #22c55e; color: white; }
  .badge-inactive { background: #f97316; color: white; }

  .stock-low { color: #f97316; font-weight: 500; }
  .stock-out { color: #ef4444; font-weight: 500; }
  .stock-in { color: #22c55e; font-weight: 500; }

  .action-btns {
    display: flex;
    gap: 6px;
  }

  .btn-edit, .btn-delete {
    padding: 4px 12px;
    border-radius: 6px;
    font-size: 11px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    cursor: pointer;
    border: 1.5px solid;
    transition: all 0.2s;
  }

  .btn-edit {
    border-color: #d0d0d0;
    background: white;
    color: #555;
  }

  .btn-edit:hover { background: #f5f5f5; }

  .btn-delete {
    border-color: #ffd0d0;
    background: white;
    color: #ef4444;
  }

  .btn-delete:hover { background: #fff0f0; }

  /* RIGHT SIDEBAR */
  .tips-card {
    background: white;
    border-radius: 14px;
    padding: 18px;
  }

  .tips-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 12px;
  }

  .tip-item {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: #444;
  }

  .tip-icon {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #f97316;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    flex-shrink: 0;
  }

  .tip-icon.check { background: #22c55e; }

  .orders-card {
    background: white;
    border-radius: 14px;
    padding: 18px;
  }

  .orders-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
  }

  .view-all-link {
    font-size: 12px;
    color: #f97316;
    font-weight: 500;
    cursor: pointer;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .order-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid #f5f5f5;
    cursor: pointer;
  }

  .order-item:last-child { border-bottom: none; }

  .order-info {
    font-size: 13px;
    color: #222;
    font-weight: 500;
  }

  .order-arrow {
    color: #999;
    font-size: 14px;
  }

  .see-all {
    display: block;
    text-align: right;
    font-size: 12px;
    color: #f97316;
    cursor: pointer;
    text-decoration: underline;
    margin-top: 4px;
    font-weight: 500;
  }

  /* EARNINGS CHART */
  .earnings-card {
    background: white;
    border-radius: 14px;
    padding: 18px;
  }

  .pie-chart-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    margin-top: 14px;
  }

  .pie-chart {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    background: conic-gradient(#f97316 0deg 216deg, #fde8d0 216deg 360deg);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .pie-labels {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .pie-label {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 500;
    color: #333;
  }

  .pie-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .pie-dot.orange { background: #f97316; }
  .pie-dot.peach { background: #fde8d0; border: 1px solid #f0c0a0; }

  .pie-pct-60 {
    position: absolute;
    left: 28px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 11px;
    font-weight: 700;
    color: white;
  }

  .pie-pct-40 {
    position: absolute;
    right: 14px;
    bottom: 22px;
    font-size: 11px;
    font-weight: 700;
    color: #c0804a;
  }
`;

const navItems = [
  { icon: "⊞", label: "Dashboard", active: true, chevron: false },
  { icon: "▦", label: "My Products", active: false, chevron: true },
  { icon: "✉", label: "Orders", active: false, chevron: false },
  { icon: "↗", label: "Analytics", active: false, chevron: true },
  { icon: "✉", label: "Messages", active: false, chevron: false },
  { icon: "⚙", label: "Settings", active: false, chevron: false },
];

export default function SellerDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("currentUser") || "{}");
    } catch {
      return {};
    }
  });
  const [form, setForm] = useState({ title: "", price: "", category: "Electronics", description: "", image: "" });
  const [dashboardData, setDashboardData] = useState({
    totalSales: "$0",
    totalProducts: 0,
    pendingOrders: 0,
    totalEarnings: "$0"
  });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('http://localhost:8000/user/seller/dashboard', { withCredentials: true });
        setDashboardData(response.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:8000/user/seller/products', { withCredentials: true });
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    const fetchOrders = async () => {
      try {
        const response = await axios.get('http://localhost:8000/user/seller/orders', { withCredentials: true });
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };

    const fetchAllData = async () => {
      await Promise.all([fetchDashboardData(), fetchProducts(), fetchOrders()]);
      setLoading(false);
    };

    fetchAllData();
  }, []);

  // Handle form submission for adding product
  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    try {
      console.log("hai", currentUser);
      const payload = { ...form, role: "seller", userId: currentUser.id };
      const response = await axios.post('http://localhost:8000/user/seller/products', payload, { withCredentials: true });
      setProducts([...products, response.data]);
      setForm({ title: "", price: "", category: "Electronics", description: "", image: "" });
      // Refresh dashboard data
      const dashboardResponse = await axios.get('http://localhost:8000/user/seller/dashboard', { withCredentials: true });
      setDashboardData(dashboardResponse.data);
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  // Handle edit product
  const handleEditProduct = async (productId, updatedData) => {
    try {
      const response = await axios.put(`http://localhost:8000/user/seller/products/${productId}`, updatedData, { withCredentials: true });
      setProducts(products.map(p => p._id === productId ? response.data : p));
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  // Handle delete product
  const handleDeleteProduct = async (productId) => {
    try {
      await axios.delete(`http://localhost:8000/user/seller/products/${productId}`, { withCredentials: true });
      setProducts(products.filter(p => p._id !== productId));
      // Refresh dashboard data
      const dashboardResponse = await axios.get('http://localhost:8000/user/seller/dashboard', { withCredentials: true });
      setDashboardData(dashboardResponse.data);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <style>{styles}</style>
      <div className="dashboard-wrapper">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <div className="sidebar-logo">
           
            <span className="logo-text">Seller panel</span>
          </div>

          <div className="sidebar-profile">
            <div className="profile-avatar">
              <div className="profile-avatar-placeholder">J</div>
            </div>
            <div className="profile-info">
              <div className="name">John Doe</div>
              <div className="role">Seller Account</div>
            </div>
          </div>

          <nav className="nav-menu">
            {navItems.map((item) => (
               <div
      key={item.label}
      className={`nav-item ${activeNav === item.label ? "active" : ""}`}
    >
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();

          if (item.label === "Products") {
            navigate("/productList");
          } else if (item.label === "Sellers") {
            navigate("/allSellers");
          } else if (item.label === "Orders") {
            navigate("/allOrders");
          } 
          else if(item.label === "My Products"){
            navigate("/productStatus");
          }
          else { 
            setActiveNav(item.label);
          }
        }}
        className="nav-link"
      >
        <span className="nav-icon">{item.icon}</span>
        <span>{item.label}</span>
        {item.chevron && <span className="chevron">›</span>}
      </a>
    </div>
            ))}
          </nav>

          <button className="logout-btn">
            <span>👤</span> Log Out
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="main-content">
          <div className="topbar">
            <h1 className="topbar-title">Seller Dashboard</h1>
            <div className="topbar-actions">
              <button className="icon-btn">🔔</button>
              <button className="icon-btn" style={{ position: "relative" }}>
                🛒
                <span className="notif-badge">1</span>
              </button>
              <div className="user-avatar-top">J</div>
            </div>
          </div>

          <div className="content-area">
            {/* Stats Row spans full width */}
            <div className="stats-row" style={{ gridColumn: "1 / -1" }}>
              {[
                { icon: "🎯", label: "Total Sales", value: dashboardData.totalSales, iconClass: "" },
                { icon: "✉", label: "Products Listed", value: dashboardData.totalProducts, iconClass: "green" },
                { icon: "≡", label: "Orders Pending", value: dashboardData.pendingOrders, iconClass: "" },
                { icon: "🎯", label: "Total Earnings", value: dashboardData.totalEarnings, iconClass: "" },
              ].map((s) => (
                <div className="stat-card" key={s.label}>
                  <div className={`stat-icon ${s.iconClass}`}>{s.icon}</div>
                  <div className="stat-label">{s.label}</div>
                  <div className="stat-value">{s.value}</div>
                </div>
              ))}
            </div>

            {/* LEFT COLUMN */}
            <div className="left-col">
              {/* Add Product Form */}
              <div className="card">
                <div className="card-title">Add New Product</div>
                <form onSubmit={handleSubmitProduct}>
                  <div className="form-group">
                    <label className="form-label">Product Name</label>
                    <input
                      className="form-input"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Price</label>
                      <input
                        className="form-input"
                        type="number"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <select
                        className="form-select"
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                      >
                        <option>Electronics</option>
                        <option>Clothing</option>
                        <option>Books</option>
                        <option>Home & Kitchen</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Image URL</label>
                    <input
                      className="form-input"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="Enter image URL"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-input"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows="3"
                      required
                    />
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn-cancel" onClick={() => setForm({ title: "", price: "", category: "Electronics", description: "", image: "" })}>Cancel</button>
                    <button type="submit" className="btn-submit">Submit</button>
                  </div>
                </form>
              </div>

              {/* My Products Table */}
              <div className="card">
                <div className="card-title">My Products</div>
                <table className="products-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Category</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id}>
                        <td>
                          <div className="product-cell">
                            <div className="product-thumb">
                              {p.image ? <img src={p.image} alt={p.title} style={{width: '40px', height: '40px', objectFit: 'cover'}} /> : '📦'}
                            </div>
                            <span className="product-name">{p.title}</span>
                          </div>
                        </td>
                        <td>${p.price}</td>
                        <td>{p.category}</td>
                        <td>
                          <div className="action-btns">
                            <button className="btn-edit" onClick={() => {
                              // For now, just log. In a real app, you'd open an edit modal
                              console.log('Edit product:', p);
                            }}>Edit</button>
                            <button className="btn-delete" onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="right-col">
              {/* Product Tips */}
              <div className="tips-card">
                <div className="card-title">Product Tips</div>
                <div className="tips-list">
                  <div className="tip-item">
                    <div className="tip-icon">🎯</div>
                    Use high-quality images.
                  </div>
                  <div className="tip-item">
                    <div className="tip-icon">🎯</div>
                    Write clear descriptions.
                  </div>
                  <div className="tip-item">
                    <div className="tip-icon check">✓</div>
                    Optimize pricing.
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="orders-card">
                <div className="orders-header">
                  <div className="card-title" style={{ margin: 0 }}>Recent Orders</div>
                  <a className="view-all-link">View All ›</a>
                </div>
                {orders.slice(0, 3).map((o, i) => (
                  <div className="order-item" key={o._id}>
                    <span className="order-info">#{o._id.slice(-6)} &nbsp; {o.customer?.name || 'Customer'} &nbsp; ${o.products?.reduce((sum, p) => sum + parseFloat(p.price || 0), 0) || 0}</span>
                    <span className="order-arrow">›</span>
                  </div>
                ))}
                <span className="see-all">See All</span>
              </div>

              {/* Earnings Overview */}
              <div className="earnings-card">
                <div className="card-title">Earnings Overview</div>
                <div className="pie-chart-wrapper">
                  <div className="pie-chart">
                    <span className="pie-pct-60">60%</span>
                    <span className="pie-pct-40">40%</span>
                  </div>
                  <div className="pie-labels">
                    <div className="pie-label">
                      <div className="pie-dot orange"></div>
                      Online
                    </div>
                    <div className="pie-label">
                      <div className="pie-dot peach"></div>
                      In-Store
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}