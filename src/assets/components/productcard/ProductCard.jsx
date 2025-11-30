import React, { useState } from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);

  if (!product) return null;

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-badges">
          {product.badges?.map((badge, index) => (
            <span key={index} className={`badge ${badge.toLowerCase()}`}>
              {badge}
            </span>
          ))}
        </div>
        
        <button 
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {isLiked ? '♥' : '♡'}
        </button>
      </div>
      
      <div className="product-info">
        <div className="product-price">
          {product.oldPrice && (
            <span className="product-old-price">{product.oldPrice} ₽</span>
          )}
          <div className="current-price">{product.price} ₽</div>
        </div>
        
        <div className="product-name">{product.name}</div>
        
        <button className="select-btn">Выбрать</button>
      </div>
    </div>
  );
};

export default ProductCard