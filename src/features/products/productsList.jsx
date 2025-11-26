import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  loadProducts,
  selectFilteredProducts,
  selectProductsStatus,
  selectProductsError,
  setSearch,
  setCategory,
  selectSearch,
  selectCategory,
} from './productsSlice';
import ProductCard from '../../components/ProductCard';
import SearchFilterBar from '../../components/SearchFilterBar';

function ProductsList() {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const search = useSelector(selectSearch);
  const category = useSelector(selectCategory);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadProducts());
    }
  }, [status, dispatch]);

  const handleSearchChange = (value) => {
    dispatch(setSearch(value));
  };

  const handleCategoryChange = (value) => {
    dispatch(setCategory(value));
  };

  return (
    <div className="space-y-4">
      {/* Search bar */}
      <SearchFilterBar
        search={search}
        category={category}
        onSearchChange={handleSearchChange}
        onCategoryChange={handleCategoryChange}
      />

      {/* Status messages */}
      {status === 'loading' && <p>Loading products...</p>}
      {status === 'failed' && <p>Error: {error}</p>}

      {/* MAIN LAYOUT */}
      {status === 'succeeded' && (
        <div className="shop-layout">

          {/* FILTERS SIDEBAR */}
          <aside className="filters-col">
            <h4 style={{ margin: 0, marginBottom: 12 }}>Filters</h4>

            {/* Category Filter */}
            <div style={{ marginTop: 8 }}>
              <div style={{ marginBottom: 8 }}>Category</div>
              <select
                value={category}
                className="category-select"
                onChange={(e) => dispatch(setCategory(e.target.value))}
              >
                <option value="all">All</option>
              </select>
            </div>
          </aside>

          {/* PRODUCTS LIST */}
          <div className="products-col">
            <div className="products-grid">
              {products.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                />
              ))}

              {products.length === 0 && <p>No products found.</p>}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default ProductsList;
