// client/src/App.jsx
import './styles.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductGrid from './components/products/ProductGrid'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProductGrid />
    </>
  )
}
