import { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // BAD CODE — hardcoded backend URL (will be caught by SonarCloud later)
    fetch("http://backend-ip:3000/api/products")
      .then(r => r.json())
      .then(setProducts);
  }, []);

  return (
    <div>
      <h1>ShopApp</h1>
      {products.map(p => (
        <div key={p.id}>{p.name} — ₹{p.price}</div>
      ))}
    </div>
  );
}
