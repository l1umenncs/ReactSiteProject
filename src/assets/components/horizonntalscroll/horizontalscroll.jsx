import React, { useRef } from 'react';
import './HorizontalScroll.css';

import acss from '../../images/acss.png'
import hoodie from '../../images/hoodie.png'
import jeans from '../../images/jeans.png'
import kurtka from '../../images/kurtka.png'
import sertf from '../../images/sertf.png'
import tshirt from '../../images/tshirt.png'
 

const HorizontalScroll = () => {
  const scrollRef = useRef(null);
  
  const items = [
    { name: 'Аксессуар', image: acss  },
    { name: 'Футболки', image: tshirt },
    { name: 'Толстовки', image: hoodie  },
    { name: 'Куртки', image: kurtka },
    { name: 'Штаны', image: jeans },
    { name: 'Сертификат', image: sertf }
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="scroll-container">
      <button className="scroll-btn left" onClick={scrollLeft}>
        ‹
      </button>
      
      <div className="horizontal-scroll" ref={scrollRef}>
        {items.map((item, index) => (
          <div key={index} className="scroll-item">
            <img src={item.image} alt={item.name} className="item-image" />
            <span className="item-name">{item.name}</span>
          </div>
        ))}
      </div>

      <button className="scroll-btn right" onClick={scrollRight}>
        ›
      </button>
    </div>
  );
};

export default HorizontalScroll;