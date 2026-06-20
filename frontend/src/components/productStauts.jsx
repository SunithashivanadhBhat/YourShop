import React, { useState, useEffect } from "react";
import "./product.css";

const STATS = [
  {
    label: "Total Products",
    value: 126,
    sub: "All products",
    subClass: "",
    iconClass: "orange",
    icon: "🛍️",
  },
  {
    label: "Active",
    value: 89,
    sub: "70.6%",
    subSuffix: " of total",
    subClass: "green",
    iconClass: "green",
    icon: "✅",
  },
  {
    label: "Pending",
    value: 18,
    sub: "14.3%",
    subSuffix: " of total",
    subClass: "amber",
    iconClass: "amber",
    icon: "🕐",
  },
  {
    label: "Rejected",
    value: 7,
    sub: "5.6%",
    subSuffix: " of total",
    subClass: "red",
    iconClass: "red",
    icon: "❌",
  },
  {
    label: "Inactive",
    value: 12,
    sub: "9.5% of total",
    subClass: "",
    iconClass: "gray",
    icon: "⏸️",
  },
];

function StatusBadge({ status }) {
  if (status === "Active") {
    return (
      <span className="badge active">
        <span className="dot" /> Active
      </span>
    );
  }
  if (status === "Pending") {
    return (
      <span className="badge pending">
        <span className="pending-icon">🕐</span> Pending
      </span>
    );
  }
  if (status === "Rejected") {
    return (
      <span className="badge rejected">
        <span className="rejected-icon">⊗</span> Rejected
      </span>
    );
  }
  if (status === "Inactive") {
    return (
      <span className="badge inactive">
        <span className="dot" /> Inactive
      </span>
    );
  }
  return null;
}

export default function ProductStatus() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [sort, setSort] = useState("Sort by: Latest");
  const [currentPage, setCurrentPage] = useState(1);
  const [productData, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products?page=1&limit=20')
      .then((response) => response.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  // Reset to page 1 when search or category filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter]);

  const itemsPerPage = 3;
  const filtered = productData.filter((p) => {
    const matchSearch =
      (p.title?.toLowerCase() || '').includes(search.toLowerCase()) ||
      (p.category?.name?.toLowerCase() || '').includes(search.toLowerCase());
    const matchCat =
      categoryFilter === "All Categories" || p.category?.name === categoryFilter;
    return matchSearch && matchCat;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filtered.slice(startIndex, endIndex);

  return (
    <div className="app" style= {{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="page-header-left">
          <h1>Product Status</h1>
          <p>Overview of all your products and their current status.</p>
        </div>
        <div className="header-right">
          <div className="notif-wrap">
            <span className="notif-icon">🔔</span>
            <span className="notif-badge">5</span>
          </div>
          <div className="seller-info">
            <div className="seller-avatar">👤</div>
            <span className="seller-label">Seller</span>
            <span className="chevron">▾</span>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className={`stat-icon-wrap ${s.iconClass}`}>{s.icon}</div>
            <div className="stat-body">
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
              <div className={`stat-sub ${s.subClass}`}>
                {s.subSuffix ? (
                  <>
                    <strong>{s.sub}</strong>
                    {s.subSuffix}
                  </>
                ) : (
                  s.sub
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* TOOLBAR */}
      <div className="toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          disabled
          title="Status filtering not available for API data"
        >
          <option>All Status</option>
          <option>Active</option>
          <option>Pending</option>
          <option>Rejected</option>
          <option>Inactive</option>
        </select>

        <select
          className="filter-select"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option>All Categories</option>
          {[...new Set(productData.map(p => p.category?.name).filter(Boolean))].map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>

        <div className="toolbar-spacer" />

        <select
          className="filter-select sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option>Sort by: Latest</option>
          <option>Sort by: Oldest</option>
          <option>Sort by: Price ↑</option>
          <option>Sort by: Price ↓</option>
        </select>

        <button className="btn-add">＋ Add Product</button>
      </div>

      {/* TABLE */}
      <div className="table-wrap">
        <table className="products-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>SKU</th>
              <th>Price</th>
              <th>Status</th>
              <th>Last Updated</th>
              <th className="center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                  Loading products...
                </td>
              </tr>
            ) : (
              paginatedProducts.map((product) => (
                <React.Fragment key={product.id}>
                  <tr>
                    {/* Product */}
                    <td>
                      <div className="product-cell">
                        <div className="product-img">
                          <img
                            src={product.images?.[0]}
                            alt={product.title}
                            onError={(e) => {
                              e.target.style.display = "none";
                              e.target.parentNode.textContent = "📦";
                            }}
                          />
                        </div>
                        <div>
                          <div className="product-name">{product.title}</div>
                          <div className="product-cat">{product.category?.name || 'Uncategorized'}</div>
                        </div>
                      </div>
                    </td>

                    {/* SKU */}
                    <td>
                      <span className="sku-text">SKU-{product.id}</span>
                    </td>

                    {/* Price */}
                    <td>
                      <span className="price-text">${product.price}</span>
                    </td>

                    {/* Status */}
                    <td>
                      <StatusBadge status="Active" />
                    </td>

                    {/* Last Updated */}
                    <td>
                      <div className="updated-date">{new Date().toLocaleDateString()}</div>
                      <div className="updated-time">{new Date().toLocaleTimeString()}</div>
                    </td>

                    {/* Actions */}
                    <td className="center">
                      <div className="actions-cell" style={{ justifyContent: "center" }}>
                        <button className="icon-btn" title="View">👁</button>
                        <button className="icon-btn dots" title="More">⋮</button>
                      </div>
                    </td>
                  </tr>
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>

        {/* FOOTER */}
        <div className="table-footer">
          <span className="showing-text">
            Showing {filtered.length === 0 ? 0 : startIndex + 1} to {Math.min(endIndex, filtered.length)} of {filtered.length} products
          </span>
          <div className="pagination">
            <button
              className="page-btn nav"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              ‹
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={`page-btn ${currentPage === n ? "active" : ""}`}
                onClick={() => setCurrentPage(n)}
              >
                {n}
              </button>
            ))}
            {totalPages > 5 && (
              <>
                <button className="page-btn dots">…</button>
                <button
                  className={`page-btn ${currentPage === totalPages ? "active" : ""}`}
                  onClick={() => setCurrentPage(totalPages)}
                >
                  {totalPages}
                </button>
              </>
            )}
            <button
              className="page-btn nav"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}