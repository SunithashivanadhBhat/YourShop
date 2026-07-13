import React, { useEffect, useMemo, useState } from "react";
import "./orders.css";
import { buildApiUrl } from "../api";

const BACKEND_URL = buildApiUrl("/user/allOrders");
const AVATAR_COLORS = ["#fcd9b0", "#d1fae5", "#dbeafe", "#fce7f3", "#ede9fe", "#fef3c7", "#d1fae5", "#fce7f3"];

function getInitials(name) {
  return String(name || "User")
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getAvatarColor(seed) {
  const hash = String(seed || "").split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

function normalizeStatus(status) {
  const normalized = String(status || "pending").toLowerCase();
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

function mapShipping(status) {
  const normalized = String(status || "pending").toLowerCase();
  if (normalized === "pending") return "Pending";
  if (normalized === "confirmed") return "Confirmed";
  if (normalized === "shipped") return "Shipped";
  if (normalized === "delivered") return "Delivered";
  return "Processing";
}

function computeOrderAmount(products) {
  return products?.reduce((sum, item) => {
    const price = Number(String(item.price || "0").replace(/[^0-9.]/g, "")) || 0;
    return sum + price * (item.quantity || 1);
  }, 0) || 0;
}

function PaymentBadge({ status }) {
  if (status === "Paid") return <span className="badge paid"><span className="dot" />Paid</span>;
  if (status === "Pending") return <span className="badge pending-p"><span className="dot" />Pending</span>;
  if (status === "Refunded") return <span className="badge refunded"><span className="dot" />Refunded</span>;
  return <span className="badge unknown"><span className="dot" />{status || "Unknown"}</span>;
}

function ShippingBadge({ status }) {
  if (status === "Shipped") return <span className="badge shipped"><span className="dot" />Shipped</span>;
  if (status === "Processing") return <span className="badge processing"><span className="dot" />Processing</span>;
  if (status === "Confirmed") return <span className="badge confirmed"><span className="dot" />Confirmed</span>;
  if (status === "Pending") return <span className="badge pending-s"><span className="dot" />Pending</span>;
  if (status === "Delivered") return <span className="badge delivered"><span className="dot" />Delivered</span>;
  if (status === "Cancelled") return <span className="badge cancelled-s"><span className="dot" />Cancelled</span>;
  return <span className="badge unknown"><span className="dot" />{status || "Unknown"}</span>;
}

function StatusBadge({ status }) {
  const cls = status.toLowerCase();
  return <span className={`status-badge ${cls}`}>{status}</span>;
}

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [orderStatus, setOrderStatus] = useState("Order Status");
  const [paymentStatus, setPaymentStatus] = useState("Payment Status");
  const [shippingStatus, setShippingStatus] = useState("Shipping Status");
  const [seller, setSeller] = useState("All Sellers");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 8;

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(BACKEND_URL, { credentials: "include" });
        if (!response.ok) {
          throw new Error("Failed to load orders");
        }

        const data = await response.json();
        const normalizedOrders = data.map((order) => {
          const customerName = order.customer?.name || order.customer?.email || "Customer";
          const customerEmail = order.customer?.email || order.customer?.name || "unknown@example.com";
          const sellerName = order.products?.[0]?.seller?.name || "Unknown Seller";
          const amountValue = computeOrderAmount(order.products);

          return {
            ...order,
            id: order._id,
            customer: {
              name: customerName,
              email: customerEmail,
              initials: getInitials(customerName),
              color: getAvatarColor(customerName),
            },
            seller: sellerName,
            date: order.createdAt
              ? new Date(order.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "N/A",
            time: order.createdAt
              ? new Date(order.createdAt).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "--",
            amountValue,
            amount: formatCurrency(amountValue),
            payment: normalizeStatus(order.status) === "Pending" ? "Pending" : "Paid",
            shipping: mapShipping(order.status),
            status: normalizeStatus(order.status),
            items: order.products?.reduce((sum, item) => sum + (item.quantity || 1), 0) || 0,
          };
        });

        setOrders(normalizedOrders);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const uniqueSellers = useMemo(
    () => ["All Sellers", ...new Set(orders.map((order) => order.seller).filter(Boolean))],
    [orders]
  );

  const totalRevenue = useMemo(
    () => orders.reduce((sum, order) => sum + (order.amountValue || 0), 0),
    [orders]
  );

  const stats = [
    { label: "Total Orders", value: orders.length, change: "+0.0%", dir: "up", icon: "🛍️" },
    { label: "Total Revenue", value: formatCurrency(totalRevenue), change: "+0.0%", dir: "up", icon: "💰" },
    { label: "Pending Orders", value: orders.filter((order) => order.status === "Pending").length, change: "-0.0%", dir: "down", icon: "🕐" },
    { label: "Completed Orders", value: orders.filter((order) => order.status === "Completed").length, change: "+0.0%", dir: "up", icon: "✅" },
  ];

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesQuery =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customer.name.toLowerCase().includes(query) ||
        order.customer.email.toLowerCase().includes(query) ||
        order.seller.toLowerCase().includes(query);

      const matchesStatus = orderStatus === "Order Status" || order.status === orderStatus;
      const matchesPayment = paymentStatus === "Payment Status" || order.payment === paymentStatus;
      const matchesShipping = shippingStatus === "Shipping Status" || order.shipping === shippingStatus;
      const matchesSeller = seller === "All Sellers" || order.seller === seller;

      return matchesQuery && matchesStatus && matchesPayment && matchesShipping && matchesSeller;
    });
  }, [orders, search, orderStatus, paymentStatus, shippingStatus, seller]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filtered, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, orderStatus, paymentStatus, shippingStatus, seller]);

  useEffect(() => {
    if (currentPage > pageCount) {
      setCurrentPage(pageCount);
    }
  }, [currentPage, pageCount]);

  const pageNumbers = useMemo(() => {
    if (pageCount <= 7) {
      return Array.from({ length: pageCount }, (_, index) => index + 1);
    }

    const pages = [1];
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(pageCount - 1, currentPage + 1);

    if (start > 2) {
      pages.push("start-dots");
    }

    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }

    if (end < pageCount - 1) {
      pages.push("end-dots");
    }

    pages.push(pageCount);
    return pages;
  }, [pageCount, currentPage]);

  const startItem = filtered.length ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const endItem = Math.min(filtered.length, currentPage * PAGE_SIZE);

  return (
    <div className="app" style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Orders</h1>
          <p>View and manage all customer orders across the platform.</p>
        </div>
        <div className="page-header-right">
          <div className="header-search">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search by order ID, customer, email..." />
          </div>
          <div className="date-range">
            <span className="date-icon">📅</span>
            May 13, 2024 – Jun 12, 2024
          </div>
          <div className="notif-wrap">
            <span className="notif-icon">🔔</span>
            <span className="notif-badge">8</span>
          </div>
          <div className="admin-info">
            <div className="admin-avatar">👤</div>
            <div className="admin-text">
              <div className="name">Admin</div>
              <div className="role">Super Admin</div>
            </div>
            <span className="chevron">▾</span>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon-wrap">{s.icon}</div>
            <div className="stat-body">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-change ${s.dir}`}>
                <span className="arrow">{s.dir === "up" ? "▲" : "▼"}</span>
                <strong>{s.change}</strong> from last month
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className="toolbar">
        <div className="toolbar-search">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search orders..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select className="filter-select" value={orderStatus} onChange={e => setOrderStatus(e.target.value)}>
          <option>Order Status</option>
          <option>Completed</option>
          <option>Processing</option>
          <option>Pending</option>
          <option>Cancelled</option>
          <option>Confirmed</option>
        </select>

        <select className="filter-select" value={paymentStatus} onChange={e => setPaymentStatus(e.target.value)}>
          <option>Payment Status</option>
          <option>Paid</option>
          <option>Pending</option>
          <option>Refunded</option>
        </select>

        <select className="filter-select" value={shippingStatus} onChange={e => setShippingStatus(e.target.value)}>
          <option>Shipping Status</option>
          <option>Shipped</option>
          <option>Processing</option>
          <option>Confirmed</option>
          <option>Pending</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>

        <select className="filter-select" value={seller} onChange={e => setSeller(e.target.value)}>
          {uniqueSellers.map((sellerOption) => (
            <option key={sellerOption} value={sellerOption}>{sellerOption}</option>
          ))}
        </select>

        <button className="btn-filters">🔽 Filters</button>

        <div className="toolbar-spacer" />

        <button className="btn-export">⬇ Export</button>
      </div>

      {/* TABLE */}
      <div className="table-wrap">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Seller</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Shipping</th>
              <th>Status</th>
              <th>Items</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="10" className="loading-row">Loading orders…</td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="10" className="error-row">{error}</td>
              </tr>
            ) : filtered.length ? (
              paginatedOrders.map((order) => (
                <tr key={order.id}>
                  <td><span className="order-id">{order.id}</span></td>
                  <td>
                    <div className="customer-cell">
                      <div
                        className="customer-avatar"
                        style={{ background: order.customer.color }}
                      >
                        {order.customer.initials}
                      </div>
                      <div>
                        <div className="customer-name">{order.customer.name}</div>
                        <div className="customer-email">{order.customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="seller-cell">
                      {order.seller}
                      <span className="verified-icon">🔶</span>
                    </div>
                  </td>
                  <td>
                    <div className="date-main">{order.date}</div>
                    <div className="date-time">{order.time}</div>
                  </td>
                  <td><span className="amount">{order.amount}</span></td>
                  <td><PaymentBadge status={order.payment} /></td>
                  <td><ShippingBadge status={order.shipping} /></td>
                  <td><StatusBadge status={order.status} /></td>
                  <td><span className="items-count">{order.items}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="icon-btn" title="View">👁</button>
                      <button className="icon-btn dots" title="More">⋮</button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="no-results">No orders found.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* FOOTER */}
        <div className="table-footer">
          <span className="showing-text">
            Showing {startItem} to {endItem} of {filtered.length} orders
          </span>
          <div className="pagination">
            <button
              className="page-btn nav"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              ‹
            </button>
            {pageNumbers.map((page, index) =>
              typeof page === "string" ? (
                <span key={`${page}-${index}`} className="page-btn dots">
                  …
                </span>
              ) : (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? "active" : ""}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}
            <button
              className="page-btn nav"
              onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
              disabled={currentPage === pageCount}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}