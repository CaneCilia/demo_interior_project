import React, { useState } from 'react';

const productsData = {
  Mobiles: [
    { id: 'a', name: 'A Series', image: '/Aseries.png' },
    { id: 'f', name: 'F Series', image: '/Fseries.png' },
    { id: 'm', name: 'M Series', image: '/banner3.jpg' },
    { id: 's', name: 'S Series', image: '/Sseries.png' },
  ],
  Laptops: [
    { id: 'galaxybook', name: 'Galaxy Book', image: '/Galaxybook.jpg' },
    { id: 'foldable', name: 'Foldable', image: '/banner2.jpg' },
  ],
};

const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleBackClick = () => {
    setSelectedProduct(null);
  };

  if (selectedProduct) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <button onClick={handleBackClick} style={{ marginBottom: '20px' }}>Back to Products</button>
        <h2>{selectedProduct.name} Details</h2>
        <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '300px', borderRadius: '12px' }} />
        <p style={{ marginTop: '15px' }}>Details about {selectedProduct.name} will go here.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>Products</h1>
      {Object.entries(productsData).map(([category, products]) => (
        <div key={category} style={{ marginBottom: '40px' }}>
          <h2 style={{ textAlign: 'center' }}>{category}</h2>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '30px',
              marginTop: '20px',
            }}
          >
            {products.map((product) => (
              <div
                key={product.id}
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  width: '180px',
                  height: '200px',
                  backgroundImage: `url(${product.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  textShadow: '1px 1px 2px black',
                  transition: 'transform 0.3s ease',
                }}
                onClick={() => handleProductClick(product)}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {product.name}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
