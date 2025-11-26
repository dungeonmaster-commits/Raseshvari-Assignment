import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { loadProducts } from './productsSlice';
import { motion } from 'framer-motion';

export default function ProductDetails(){
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(()=>{ if(status==='idle') dispatch(loadProducts()); },[status,dispatch]);
  const product = items.find(p=>String(p.id)===String(id));

  if(!product) return <p style={{padding:20}}>Loading...</p>;

  return (
    <div className="container">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}} className="product-detail-wrap">
        <div className="detail-image">
          <img src={product.image} alt={product.title} style={{width:'100%',borderRadius:12}}/>
        </div>
        <div className="detail-info">
          <h1 style={{fontSize:26,fontWeight:800}}>{product.title}</h1>
          <p style={{color:'var(--muted)',marginTop:8}}>{product.category}</p>
          <p style={{marginTop:12,opacity:0.9}}>{product.description}</p>
          <h2 style={{marginTop:20,fontSize:24,color:'var(--accent)'}}>${product.price}</h2>
          <div style={{marginTop:18,display:'flex',gap:12}}>
            <button className="pcard-btn btn-primary">Add to Bag</button>
            <button className="pcard-btn btn-secondary">Wishlist</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}