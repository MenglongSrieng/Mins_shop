import ProductCard from "../components/ProductCard";
import { getProducts } from "../data/Products"
import { Link } from "react-router-dom"

export default function Home() {
  const products = getProducts();
  return (
   <div className="page">
     Home page
        <div className="home-hero">
            <h1 className="home-title">Welcome to my shop Store</h1>
            <p className="home-subtitle">Discover amazing products at great prices</p>
        </div>
        <div className="container">
            <h1 className="page-title">Our Products</h1>
            <div className="product-grid">
                {products.map((product)=>
                <ProductCard product={product}  key={product.id} />

                )}
            </div>
        </div>
     
     
   </div>
  )
}