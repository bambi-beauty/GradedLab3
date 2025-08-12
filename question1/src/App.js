import React, { useState, useEffect } from 'react';
import'./shop.css';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch');
        }
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setFilteredProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error:', err);
        setError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (search === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [search, products]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  if (loading) {
    return <div className="loading">Loading products.....</div>;
  }

  if (error) {
    return <div className="error">Failed to load products. Please try again later.</div>;
  }

  return (
    <div className="App">
      <h1>Products Catalog</h1>
      
      <div className="search-box">
        <input type="text"placeholder="Search products..."value={search}
          onChange={handleSearchChange}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <p>Product does not exist.</p>
      ) : (
        <div className="product-list">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p>${product.price}</p>
              <p>{product.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;