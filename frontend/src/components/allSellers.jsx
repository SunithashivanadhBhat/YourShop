import React, { useEffect, useMemo, useState } from "react";
import "./sellers.css";
import { buildApiUrl } from "../api";

const BACKEND_URL = buildApiUrl("/user/admin/sellers");

const AVATAR_COLORS = ["#fcd9b0", "#d1fae5", "#dbeafe", "#fce7f3", "#ede9fe", "#fef3c7", "#d1fae5", "#fce7f3"];

function getInitials(name) {
  return name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
}

export default function AllSellers() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [currentPage, setCurrentPage] = useState(1);
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const PAGE_SIZE = 8;

  useEffect(() => {
    const fetchSellers = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (statusFilter !== "All Status") params.set("status", statusFilter);

        const response = await fetch(
          `${BACKEND_URL}${params.toString() ? `?${params.toString()}` : ""}`,
          { credentials: "include" }
        );

        if (!response.ok) {
          throw new Error("Failed to load sellers");
        }

        const data = await response.json();
        setSellers(data);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load sellers");
      } finally {
        setLoading(false);
      }
    };

    fetchSellers();
  }, [search, statusFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  const stats = [
    { label: "Total Sellers", value: sellers.length, change: "+0.0%", dir: "up", icon: "👥" },
    { label: "Active Sellers", value: sellers.filter((s) => s.status === "Active").length, change: "+0.0%", dir: "up", icon: "🏪" },
    { label: "Inactive Sellers", value: sellers.filter((s) => s.status === "Inactive").length, change: "-0.0%", dir: "down", icon: "🚫" },
    { label: "New Sellers (This Month)", value: Math.max(0, Math.round(sellers.length * 0.12)), change: "+14.7%", dir: "up", icon: "🛍️" },
  ];

  const filtered = useMemo(() => {
    return sellers.filter((s) => statusFilter === "All Status" || s.status === statusFilter);
  }, [sellers, statusFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginatedSellers = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return filtered.slice(startIndex, startIndex + PAGE_SIZE);
  }, [filtered, currentPage]);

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
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="brand-icon">🛒</div>
          ShopHub
        </div>
        <div className="navbar-right">
          <button className="notif-btn">
            🔔
            <span className="notif-badge">3</span>
          </button>
          <div className="divider-v" />
          <div className="admin-info">
            <div className="admin-avatar">
              <img
                src="https://i.pravatar.cc/40?img=12"
                alt="Admin"
                onError={e => { e.target.style.display = "none"; }}
              />
            </div>
            <div className="admin-text">
              <div className="name">Admin</div>
              <div className="role">Super Admin</div>
            </div>
            <span className="chevron-down">▾</span>
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <div className="main">
        {/* PAGE HEADER */}
        <div className="page-header">
          <div className="page-title">
            <h1>All Sellers</h1>
            <p>View and manage all sellers registered on the platform.</p>
          </div>
          <button className="btn-add">＋ Add New Seller</button>
        </div>

        {/* STATS */}
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">{s.icon}</div>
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

        {/* TABLE SECTION */}
        <div className="table-section">
          {/* TOOLBAR */}
          <div className="table-toolbar">
            <div className="toolbar-left">
              <select
                className="status-select"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
              <div className="search-box">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search sellers..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
            <button className="btn-export">⬇ Export</button>
          </div>

          {/* TABLE */}
          <table className="sellers-table">
            <thead>
              <tr>
                {["Seller", "Store Name", "Email", "Phone", "Status", "Joined On", "Total Products", "Total Orders", "Actions"].map(col => (
                  <th key={col}>
                    {col !== "Actions" ? (
                      <span className="th-inner">
                        {col} <span className="sort-icon">⇅</span>
                      </span>
                    ) : col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="loading-row">Loading sellers…</td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="9" className="error-row">{error}</td>
                </tr>
              ) : filtered.length ? (
                paginatedSellers.map((seller, idx) => (
                  <tr key={seller.id}>
                    <td>
                      <div className="seller-cell">
                        <div
                          className="seller-avatar"
                          style={{ background: AVATAR_COLORS[idx % AVATAR_COLORS.length] }}
                        >
                          <img
                            src={`https://i.pravatar.cc/36?img=${idx + 20}`}
                            alt={seller.name}
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.parentNode.textContent = getInitials(seller.name);
                            }}
                          />
                        </div>
                        <span className="seller-name">{seller.name}</span>
                      </div>
                    </td>
                    <td>{seller.store || "Seller Store"}</td>
                    <td>{seller.email}</td>
                    <td>{seller.phone || "—"}</td>
                    <td>
                      <span className={`badge ${seller.status ? seller.status.toLowerCase() : "unknown"}`}>
                        {seller.status || "Unknown"}
                      </span>
                    </td>
                    <td>{seller.joined || "N/A"}</td>
                    <td>{seller.products ?? "—"}</td>
                    <td>{seller.orders ?? "—"}</td>
                    <td>
                      <button className="actions-btn" title="More actions">⋮</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9" className="no-results">No sellers found.</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* FOOTER */}
          <div className="table-footer">
            <span className="showing-text">
              Showing {startItem} to {endItem} of {filtered.length} sellers
            </span>
            <div className="pagination">
              <button
                className="page-btn nav"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                ‹
              </button>
              {pageNumbers.map((page, index) => (
                typeof page === "string" ? (
                  <span key={`${page}-${index}`} className="page-btn dots">…</span>
                ) : (
                  <button
                    key={page}
                    className={`page-btn ${currentPage === page ? "active" : ""}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                )
              ))}
              <button
                className="page-btn nav"
                onClick={() => setCurrentPage(p => Math.min(pageCount, p + 1))}
                disabled={currentPage === pageCount}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}