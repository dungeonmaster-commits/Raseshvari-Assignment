import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { motion } from 'framer-motion';

export default function ProductCard({ product, index=0 }) {
  const dispatch = useDispatch();
  const handleAdd = (e)=>{ e.stopPropagation(); dispatch(addToCart(product)); };
  return (
    <motion.div
      className="product-card"
      style={{ ['--i']: index }}
      initial={{ opacity:0, y:20, scale:0.98 }}
      animate={{ opacity:1, y:0, scale:1 }}
      transition={{ delay:index*0.04, duration:0.5 }}
    >
      <Link to={`/product/${product.id}`} className="card-link" style={{textDecoration:'none'}}>
        <div className="pcard-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div>
          <div className="pcard-title">{product.title}</div>
          <div className="pcard-meta">
            <div>{product.category}</div>
            <div style={{fontWeight:800,color:'var(--accent)'}}>${product.price.toFixed(2)}</div>
          </div>
        </div>
      </Link>

      <div className="pcard-actions">
        <button className="pcard-btn btn-secondary" onClick={handleAdd}>Quick View</button>
        <button className="pcard-btn btn-primary" onClick={handleAdd}>Add to Bag</button>
      </div>
    </motion.div>
  );
}