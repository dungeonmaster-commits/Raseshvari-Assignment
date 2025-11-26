import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../features/cart/cartSlice';

export default function Navbar(){
  const cartItems = useSelector(selectCartItems);
  return (
    <header className="site-navbar">
      <div className="container" style={{display:'flex',alignItems:'center',gap:20}}>
        <div className="site-logo">
          <div className="mark">P</div>
          <div style={{display:'flex',flexDirection:'column',lineHeight:1}}>
            <Link to="/" style={{fontWeight:800, fontSize:18, color:'#0b1220'}}>Product</Link>
            <div style={{fontSize:12, color:'var(--muted)'}}>Premium Store</div>
          </div>
        </div>

        <div className="search-row">
          <div className="search-input" role="search">
            <span className="icon">🔍</span>
            <input placeholder="Search for products, brands and more" aria-label="Search products" />
          </div>

          <select className="category-select" aria-label="Category">
            <option>All</option>
            <option>Men</option>
            <option>Women</option>
            <option>Kids</option>
            <option>Beauty</option>
          </select>
        </div>

        <div style={{display:'flex',gap:14,alignItems:'center'}}>
          <Link to="/wishlist" style={{color:'var(--muted)'}}>Wishlist</Link>
          <Link to="/cart" style={{fontWeight:700}}>Bag ({cartItems.length})</Link>
        </div>
      </div>
    </header>
  )
}