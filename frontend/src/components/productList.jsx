import React, { useState, useEffect } from 'react';
import './productList.css';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../reduxs/counterslice';
import Nav from './nav';
import { Link } from 'react-router-dom';

export default function ProductList() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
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

  return (
    <>
      <Nav />
      <main className="product-list-page">
        <header className="product-list-header">
          <div>
            <p className="eyebrow">Shop the latest collection</p>
            <h1>Explore Products</h1>
            <p className="subtitle">Browse popular products and choose the best items for your needs.</p>
          </div>
          {/* <div className="summary-box">
            <span>{productData.length} products</span>
            <small>Saved count: {count}</small>
            <div className="counter-actions">
              <button type="button" onClick={() => dispatch(decrement())}>-</button>
              <button type="button" onClick={() => dispatch(increment())}>+</button>
            </div>
          </div> */}
        </header>

        {loading ? (
          <div className="loading-state">Loading products...</div>
        ) : (
          <section className="products-grid">
            {productData.map((pdata) => (
              <article key={pdata.id} className="product-card">
                <div className="product-card-image">
                  <img src={pdata.images?.[0]} alt={pdata.title} />
                </div>
                <div className="product-card-body">
                  <span className="category-badge">{pdata.category?.name || 'Product'}</span>
                  <h2>{pdata.title}</h2>
                  <p className="product-description">{pdata.description?.slice(0, 100) || 'No description available.'}</p>
                </div>
                <div className="product-card-footer">
                  <div>
                    <p className="price">₹{pdata.price}</p>
                    <p className="rating">⭐ {pdata.rating?.rate ?? '0.0'} ({pdata.rating?.count ?? 0})</p>
                  </div>
                  <Link to={`/detailProduct/${pdata.id}`} className="view-button">View More</Link>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

