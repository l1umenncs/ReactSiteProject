import React, { useState } from 'react';
import ProductCard from '../productcard/ProductCard';
import ProductSearch from '../Search/ProductSearch';
import komari from '../../images/komari.png';
import womenmoment2 from '../../images/womenmoment2.png';
import menshort from '../../images/menshort.png';
import womenmoment from '../../images/womenmoment.png';
import sozvezd from '../../images/sozvezd.png';
import sertificar from '../../images/sertificar.png';

const ProductsGrid = () => {
  const [searchQuery, setSearchQuery] = useState(''); 

  const products = [
    {
      id: 1,
      name: "Футболка мужская Комары",
      price: "2 800",
      badges: ["ХИТ", "SALE"],
      image: komari
    },
    {
      id: 2,
      name: "Шапка Yamal комбинация с бумбоно...",
      price: "1 550",
      image: womenmoment2
    },
    {
      id: 3,
      name: "Шорты мужские Yamal",
      price: "3 850",
      image: menshort
    },
    {
      id: 4,
      name: "Свитшот женский укороченный Yamal est...",
      price: "2 700",
      image: womenmoment
    },
    {
      id: 5,
      name: "Брелок фирменный «Созвездие»",
      price: "640",
      badges: ["ПРЕМИУМ"],
      image: sozvezd
    },
    {
      id: 6,
      name: "Сертификат Yamal 10000",
      price: "10 000",
      image: sertificar
    }
  ];

  // Фильтрация продуктов по поисковому запросу
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div className="products-container">
      <ProductSearch 
        onSearch={handleSearch} 
        productsCount={filteredProducts.length} 
      />
      
      <div className="products-grid">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && searchQuery && (
        <div className="no-results">
          По запросу "{searchQuery}" ничего не найдено
        </div>
      )}
    </div>
  );
};

export default ProductsGrid;