import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { selectAllProducts } from '../features/products/productsSlice';

function SearchFilterBar({ search, category, onSearchChange, onCategoryChange }) {
  const products = useSelector(selectAllProducts);

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [products]);

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:12,width:'100%',marginTop:8}}>
      <div className="search-input" style={{width:'60%',maxWidth:640}}>
        <span className="icon">🔍</span>
        <input value={search} onChange={(e)=>onSearchChange(e.target.value)} placeholder="Search products..." />
      </div>

      <select value={category} onChange={(e)=>onCategoryChange(e.target.value)} className="category-select">
        {categories.map(cat=> (<option key={cat} value={cat}>{cat==='all'?'All categories':cat}</option>))}
      </select>
    </div>
  );
}

export default React.memo(SearchFilterBar);
