import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductSearch from './assets/components/Search/ProductSearch'
import PromoBanner from './assets/components/promobanner/Promo'
import HorizontalScroll from './assets/components/horizonntalscroll/horizontalscroll'
import ProductsGrid from './assets/components/productcard/ProductGrid'





const App = () => {

  return (
    <div>
        <>
        <ProductSearch />
        <PromoBanner />
        <HorizontalScroll />
        <ProductsGrid />
        </>
    </div>
  
  )
}

export default App
