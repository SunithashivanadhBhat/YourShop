import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./adminDasBoard.css";

// ── Mini SVG Icons ──────────────────────────────────────────
const Icon = {
  Dashboard: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
      <rect x="1" y="1" width="7" height="7" rx="1.5"/>
      <rect x="12" y="1" width="7" height="7" rx="1.5"/>
      <rect x="1" y="12" width="7" height="7" rx="1.5"/>
      <rect x="12" y="12" width="7" height="7" rx="1.5"/>
    </svg>
  ),
  Users: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18">
      <path d="M10 10a4 4 0 100-8 4 4 0 000 8zm-7 8a7 7 0 1114 0H3z"/>
    </svg>
  ),
  Products: () => (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
      <rect x="3" y="3" width="14" height="14" rx="2"/>
      <path d="M7 7h6M7 10h6M7 13h3" strokeLinecap="round"/>
    </svg>
  ),
  Orders: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 01-8 0"/>
    </svg>
  ),
  Analytics: () => (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path d="M2 16l4-6 4 3 4-7 4 3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  Logout: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
      <path fillRule="evenodd" d="M3 3a1 1 0 011 1v12a1 1 0 11-2 0V4a1 1 0 011-1zm7.707 3.293a1 1 0 010 1.414L9.414 9H17a1 1 0 110 2H9.414l1.293 1.293a1 1 0 01-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0z" clipRule="evenodd"/>
    </svg>
  ),
  Bell: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zm0 16a2 2 0 002-2H8a2 2 0 002 2z"/>
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
      <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"/>
    </svg>
  ),
  Edit: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="11" height="11">
      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/>
    </svg>
  ),
  Trash: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="11" height="11">
      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg viewBox="0 0 20 20" fill="currentColor" width="14" height="14">
      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd"/>
    </svg>
  ),
};

// ── Avatar with initials ────────────────────────────────────
const Avatar = ({ name, size = 34 }) => {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const colors = ["#f97316","#3b82f6","#8b5cf6","#22c55e","#ec4899","#14b8a6"];
  const bg = colors[name.charCodeAt(0) % colors.length];
  return (
    <div className="seller-avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.38 }}>
      {initials}
    </div>
  );
};

// ── Sales Analytics SVG Chart ───────────────────────────────
const SalesChart = () => {
  const pts = [[0,88],[40,70],[80,78],[120,50],[160,62],[200,30],[240,48]];
  const H = 110, W = 280;
  const y = v => H - (v / 100) * (H - 10) - 5;
  const linePath = pts.map(([x,v],i) => `${i===0?"M":"L"}${x},${y(v)}`).join(" ");
  const areaPath = linePath + ` L${pts[pts.length-1][0]},${H} L0,${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="sales-svg" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.28"/>
          <stop offset="100%" stopColor="#f97316" stopOpacity="0.01"/>
        </linearGradient>
      </defs>
      {[0.2,0.45,0.7,0.95].map(r => (
        <line key={r} x1="0" y1={H*r} x2={W} y2={H*r} stroke="#f0f2f5" strokeWidth="1"/>
      ))}
      <path d={areaPath} fill="url(#cg)"/>
      <path d={linePath} fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map(([x,v],i) => (
        <circle key={i} cx={x} cy={y(v)} r="3.5" fill="#f97316" stroke="white" strokeWidth="1.5"/>
      ))}
    </svg>
  );
};

// ── Pie Chart ───────────────────────────────────────────────
const PieChart = () => {
  const r = 46, cx = 55, cy = 55, circ = 2 * Math.PI * r;
  const act = circ * 0.70, inact = circ * 0.30;
  return (
    <svg viewBox="0 0 110 110" width="110" height="110">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#fb923c" strokeWidth="20"
        strokeDasharray={`${inact} ${act}`} strokeDashoffset={0}
        transform={`rotate(-90 ${cx} ${cy})`}/>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ea580c" strokeWidth="20"
        strokeDasharray={`${act} ${inact}`} strokeDashoffset={0}
        transform={`rotate(-90 ${cx} ${cy})`}/>
      <text x="36" y="48" fill="white" fontSize="12" fontWeight="800" textAnchor="middle" fontFamily="Nunito, sans-serif">70%</text>
      <text x="78" y="72" fill="white" fontSize="11" fontWeight="800" textAnchor="middle" fontFamily="Nunito, sans-serif">30%</text>
    </svg>
  );
};

// ── Data ────────────────────────────────────────────────────
const defaultTopSellers = [
  { name: "John Doe",      sold: "2,575", earnings: "$25,350", color: "green"  },
  { name: "Sara Smith",    sold: "2,533", earnings: "$25,500", color: "green"  },
  { name: "David Johnson", sold: "1,800", earnings: "$62,000", color: "orange" },
  { name: "Emily Brown",   sold: "2,175", earnings: "$25,000", color: "orange" },
];

const products1 = [
  { icon: "📱", name: "Smartphone X",       sub: "1,100+ sold",  price: "$ 499"   },
  { icon: "🎧", name: "Wireless Headphones", sub: "800+ sold",    price: "$ 80"    },
  { icon: "💻", name: "Laptop Pro 15",       sub: "450+ sold",    price: "$ 1,500" },
];

const products2 = [
  { icon: "📱", name: "Smartphone X",        sub: "1,200 sold · 87n sold", price: "$499"   },
  { icon: "🎧", name: "Wireless Headphones", sub: "875 · 87n sold",         price: "$80"    },
  { icon: "💻", name: "Laptop Pro 15",        sub: "1,500 sold",             price: "$1,500" },
];

const feed = [
  { name: "John Doe",   action: "added a new product",  time: "10 minutes ago" },
  { name: "Sara Smith", action: "updated a product",     time: "1 hour ago"    },
  { name: "Adam Lee",   action: "joined as new seller",  time: "2 hours ago"   },
];

const navItems = [
  { label: "Dashboard",  Icon: Icon.Dashboard,  arrow: false },
  { label: "Sellers",    Icon: Icon.Users,       arrow: true  },
  { label: "Products",   Icon: Icon.Products,    arrow: false },
  { label: "Orders",     Icon: Icon.Orders,      arrow: true  },
  { label: "Analytics",  Icon: Icon.Analytics,   arrow: true  },
 
];

// ── Component ───────────────────────────────────────────────
export default function AdminDashboard() {
  const navigate = useNavigate();
  const [active, setActive] = useState("Dashboard");
  const [summary, setSummary] = useState({
    totalSellers: 0,
    totalProductsSold: 0,
    totalEarnings: "$0",
    totalOrders: 0,
  });
  const [topSellers, setTopSellers] = useState([]);
  const [recentProducts, setRecentProducts] = useState([]);
  const [productsList, setProductsList] = useState([]);
  const [activityFeed, setActivityFeed] = useState([]);
  const [sellerOverview, setSellerOverview] = useState({
    activeSellers: 0,
    inactiveSellers: 0,
    thisMonth: "$0",
  });
  const [sellers, setSellers] = useState([]);

  useEffect(() => {
    const loadAdminDashboard = async () => {
      try {
        const [summaryRes, ordersRes, productsRes, sellersRes] = await Promise.all([
          fetch("http://localhost:8000/user/admin/summary"),
          fetch("http://localhost:8000/user/admin/orders"),
          fetch("http://localhost:8000/user/admin/products"),
          fetch("http://localhost:8000/user/admin/sellers"),
        ]);

        const summaryData = await summaryRes.json();
        if (summaryRes.ok) {
          setSummary({
            totalSellers: summaryData.totalSellers,
            totalProductsSold: summaryData.totalProductsSold,
            totalEarnings: summaryData.totalEarnings,
            totalOrders: summaryData.totalOrders,
          });
          setTopSellers(summaryData.topSellers || []);
          setRecentProducts(summaryData.recentProducts || []);
          setSellerOverview({
            activeSellers: summaryData.totalSellers,
            inactiveSellers: 0,
            thisMonth: summaryData.totalEarnings,
          });
        } else {
          console.error("Admin summary fetch failed", summaryData);
        }

        const ordersData = ordersRes.ok ? await ordersRes.json() : [];
        if (ordersRes.ok) {
          const feedItems = (ordersData || [])
            .slice(-3)
            .reverse()
            .map((orderItem) => {
              const customerName = typeof orderItem.customer === "string"
                ? orderItem.customer
                : orderItem.customer?.name || orderItem.customer?.email || "Customer";
              const productName = orderItem.product && typeof orderItem.product === "object"
                ? orderItem.product.title || orderItem.product.name || orderItem.product.category || "product"
                : String(orderItem.product || "product");
              const time = orderItem.createdAt
                ? new Date(orderItem.createdAt).toLocaleString()
                : "Just now";
              return {
                name: customerName,
                action: `placed an order for ${productName}`,
                time,
              };
            });
          setActivityFeed(feedItems);
        } else {
          console.error("Admin orders fetch failed");
        }

        const productsData = productsRes.ok ? await productsRes.json() : [];
        if (productsRes.ok) {
          setProductsList(productsData);
        } else {
          console.error("Admin products fetch failed");
        }

        const sellersData = sellersRes.ok ? await sellersRes.json() : [];
        if (sellersRes.ok) {
          setSellers(sellersData);
          // Set topSellers to actual sellers with default values
          const formattedSellers = sellersData.slice(0, 4).map((seller, index) => ({
            id: seller._id,
            name: seller.name || seller.email,
            sold: "N/A", // Since no real data
            earnings: "N/A",
            color: index < 2 ? "green" : "orange"
          }));
          setTopSellers(formattedSellers);
        } else {
          console.error("Admin sellers fetch failed");
        }
      } catch (error) {
        console.error("Admin dashboard load error", error);
      }
    };
    loadAdminDashboard();
  }, []);

  const sellersToDisplay = topSellers.length ? topSellers : defaultTopSellers;
  const productsToDisplay = recentProducts.length ? recentProducts : products1;
  const productsListDisplay = productsList.length ? productsList.slice(0, 3) : products2;
  const feedToDisplay = activityFeed.length ? activityFeed : feed;

  const handleEditSeller = async (sellerId, currentName, currentEmail) => {
    const newName = prompt("Enter new name:", currentName);
    const newEmail = prompt("Enter new email:", currentEmail);
    if (newName && newEmail) {
      try {
        const res = await fetch(`http://localhost:8000/user/admin/sellers/${sellerId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: newName, email: newEmail }),
        });
        if (res.ok) {
          // Refresh sellers
          const updatedSellers = sellers.map(s => s._id === sellerId ? { ...s, name: newName, email: newEmail } : s);
          setSellers(updatedSellers);
          setTopSellers(updatedSellers.slice(0, 4).map((seller, index) => ({
            id: seller._id,
            name: seller.name || seller.email,
            sold: "N/A",
            earnings: "N/A",
            color: index < 2 ? "green" : "orange"
          })));
        } else {
          alert("Failed to update seller");
        }
      } catch (error) {
        console.error("Edit seller error", error);
        alert("Error updating seller");
      }
    }
  };

  const handleDeleteSeller = async (sellerId) => {
    if (window.confirm("Are you sure you want to delete this seller?")) {
      try {
        const res = await fetch(`http://localhost:8000/user/admin/sellers/${sellerId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          // Refresh sellers
          const updatedSellers = sellers.filter(s => s._id !== sellerId);
          setSellers(updatedSellers);
          setTopSellers(updatedSellers.slice(0, 4).map((seller, index) => ({
            id: seller._id,
            name: seller.name || seller.email,
            sold: "N/A",
            earnings: "N/A",
            color: index < 2 ? "green" : "orange"
          })));
        } else {
          alert("Failed to delete seller");
        }
      } catch (error) {
        console.error("Delete seller error", error);
        alert("Error deleting seller");
      }
    }
  };

  return (
    <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-logo">
         
          <span className="logo-text">Admin Panel</span>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar-placeholder">J</div>
          <div className="profile-info">
            <div className="profile-name">Admin Jane</div>
            <div className="profile-role">Admin Account</div>
          </div>
        </div>

        <ul className="sidebar-nav">
          {navItems.map(({ label, Icon: NavIcon, arrow }) => (
            <li key={label} className={active === label ? "active" : ""}>
              <a href="#" onClick={e => { e.preventDefault(); if (label === "Products") { navigate('/productList'); } else if(label === "Sellers") { navigate('/allSellers'); } else if(label === 'Orders') { navigate('/allOrders'); } else { setActive(label); } }}>
                <span className="nav-icon"><NavIcon/></span>
                {label}
                {arrow && <span className="nav-arrow"><Icon.ChevronRight/></span>}
              </a>
            </li>
          ))}
        </ul>

        <div className="sidebar-logout">
          <button className="logout-btn">
            <Icon.Logout/> Log Out
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <h1 className="topbar-title">Admin Dashboard</h1>
          <div className="topbar-right">
            <div className="search-box">
              <span className="search-icon"><Icon.Search/></span>
              <input type="text" placeholder="Search..."/>
            </div>
            <div className="topbar-icon-btn"><Icon.Bell/></div>
            <div className="topbar-icon-btn">
              <Icon.Bell/>
              <span className="badge">4</span>
            </div>
            <div className="topbar-avatar">J</div>
          </div>
          </header>
        {/* CONTENT */}
        <div className="content">

          {/* STAT CARDS */}
          <div className="stat-cards">
            {[
              { cls: "orange", icon: "👥", label: "Total Sellers",       value: summary.totalSellers,   badge: null },
              { cls: "green",  icon: "📊", label: "Total Products Sold", value: summary.totalProductsSold,  badge: "+8.5%" },
              { cls: "yellow", icon: "💲", label: "Total Earnings",      value: summary.totalEarnings, badge: "12.↗"  },
              { cls: "blue",   icon: "🛒", label: "Total Orders",        value: summary.totalOrders,  badge: "+10.2%"},
            ].map(({ cls, icon, label, value, badge }) => (
              <div className="stat-card" key={label}>
                <div className={`stat-icon ${cls}`}>{icon}</div>
                <div className="stat-info">
                  <div className="stat-label">{label}</div>
                  <div className="stat-value">
                    {value}
                    {badge && <span className="stat-badge">{badge}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* MID ROW */}
          <div className="mid-row">
            {/* Top Sellers */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Top Sellers</span>
                
              </div>
              <table className="sellers-table">
                <thead>
                  <tr>
                    <th>Seller</th>
                    <th>Products Sold</th>
                    <th>Earnings</th>
                    <th>Status</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {sellersToDisplay.map((s, i) => (
                    <tr key={s.id || i}>
                      <td>
                        <div className="seller-cell">
                          <Avatar name={s.name}/>
                          {s.name}
                        </div>
                      </td>
                      <td>{s.sold}</td>
                      <td>{s.earnings}</td>
                      <td>
                        <span className={`status-badge ${s.color === "green" ? "active-green" : "active-orange"}`}>
                          Active
                        </span>
                      </td>
                      <td>
                        <div className="row-actions">
                          <span className={`row-dot ${s.color}`}/>
                          <button className="row-action-btn" onClick={() => handleEditSeller(s.id, s.name, s.email || s.name)}><Icon.Edit/></button>
                          <button className="row-action-btn" onClick={() => handleDeleteSeller(s.id)}><Icon.Trash/></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Sales Analytics */}
            <div className="card analytics-card">
              <div className="card-header">
                <span className="card-title">Sales Analytics</span>
                <span className="view-all">View Report <Icon.ChevronRight/></span>
              </div>
              <div className="analytics-meta">
                <span className="analytics-this-week">$8,350</span>
                <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 600 }}>This Week</span>
                <span className="analytics-last-week">$ 7,500 Last Week</span>
              </div>
              <SalesChart/>
              <div className="chart-labels">
                {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <span key={d}>{d}</span>)}
              </div>
              <div className="view-report-link">View Report</div>
            </div>
          </div>

          {/* BOTTOM ROW */}
          <div className="bottom-row">
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {/* Sellers Overview */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Sellers Overview</span>
                </div>
                <div className="overview-body">
                  <PieChart/>
                  <div className="pie-legend">
                    <div className="legend-item">
                      <span className="legend-dot" style={{ background: "#ea580c" }}/> Active
                    </div>
                    <div className="legend-item">
                      <span className="legend-dot" style={{ background: "#fb923c" }}/> Inactive
                    </div>
                  </div>
                  <div className="overview-stats">
                    <div className="overview-stat-box">
                      <span className="overview-stat-num">{sellerOverview.activeSellers}</span>
                      <span className="overview-stat-label">Active Sellers</span>
                    </div>
                    <div className="overview-stat-box">
                      <span className="overview-stat-num" style={{ color: "#374151" }}>{sellerOverview.inactiveSellers}</span>
                      <span className="overview-stat-label">Inactive Sellers</span>
                    </div>
                    <div className="overview-stat-box orange-box">
                      <span className="overview-stat-num">{sellerOverview.thisMonth}</span>
                      <span className="overview-stat-label">This Month</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity Feed */}
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Activity Feed</span>
                  {/* <span className="view-all">See All <Icon.ChevronRight/></span> */}
                </div>
                <div className="activity-list">
                  {feedToDisplay.map((item, i) => (
                    <div className="activity-item" key={i}>
                      <Avatar name={item.name} size={34}/>
                      <span className="activity-text">
                        <strong>{item.name}</strong> {item.action}
                      </span>
                      <span className="activity-time">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right column */}
            <div className="right-col">
              <div className="card" style={{ display: "flex", flexDirection: "column", gap: 12, width:"330px" }}>
                <div className="card-header">
                  <span className="card-title">Recent Products</span>
                 
                </div>
                <div className="product-list">
                  {productsToDisplay.map((p, i) => (
                    <div className="product-item" key={i}>
                      <div className="product-img">{p.icon || p.title?.charAt(0) || "🛍"}</div>
                      <div className="product-info">
                        <div className="product-name">{p.title || p.name}</div>
                        <div className="product-sold">{p.category || p.sub}</div>
                      </div>
                      <div className="product-price">{p.price}</div>
                    </div>
                  ))}
                </div>
              </div>

              
            </div>
          </div>

        </div>{/* /content */}
      </div>{/* /main */}
    </div>
  );
}