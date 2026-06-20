import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../reduxs/counterslice";
import { addToCart } from "../reduxs/cartslice";
import "./detailProduct.css";

export default function DetailProduct() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const count = useSelector((state) => state.counter.value);
  const [product, setProduct] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  const handleAddToCart = async () => {
    if (count <= 0) {
      alert("Please select quantity greater than 0");
      return;
    }

    setIsAdding(true);
    try {
      dispatch(addToCart({
        id: product.id,
        title: product.title,
        price: product.price || 100,
        qty: count,
        images: product.images,
        description: product.description
      }));
      
      // Navigate to cart page immediately after adding
      navigate("/addToCart");
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add item to cart");
    } finally {
      setIsAdding(false);
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="page">
      <h1 className="page-title">Hey! Have a look at our product</h1>

      <div className="card">
        <div className="image-box">
          <img src={product.images[0]} alt={product.title} />
        </div>

        <div className="content">
          <h2>{product.title}</h2>

          <p className="description">{product.description}</p>

          <div className="rating">
            ⭐⭐⭐⭐⭐ <span>(25 reviews)</span>
          </div>
            <div style={{display:"flex", flexDirection:"row-reverse", marginRight:"139px"}}>
          <button 
            className="view-btn" 
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? "Adding..." : "Add to Cart"}
          </button>

          <div style={{display:"flex", flexDirection:"row", marginRight:"21px", justifyContent:"space-between", marginTop:"-26px", alignItems:"center"}}>
            <p onClick={() => dispatch(decrement())} style={{color:"black", marginRight:"23px", cursor:"pointer"}}>−</p>
            <span style={{marginRight:"23px"}}>{count}</span>
            <p onClick={() => dispatch(increment())} style={{color:"black", cursor:"pointer"}}>+</p>
          </div>
         </div>
          <h3 className="total">
            Number Of Products: <span>{count}</span>
          </h3>
        </div>
      </div>
    </div>
  );
}
