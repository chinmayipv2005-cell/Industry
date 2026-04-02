import { useEffect, useState } from "react";
import axios from "axios";

export default function NewProducts() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/products"
      );
      console.log("FETCHED:", res.data);
      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h2>All Products</h2>

      {products.length === 0 && <p>No products found</p>}

      {products.map((p) => (
        <div key={p._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{p.name}</h3>
          <p>{p.price}</p>
          <p>{p.desc}</p>

          <img
            src={p.img}
            alt={p.name}
            width="200"
            onError={(e) =>
              (e.target.src = "https://via.placeholder.com/200")
            }
          />
        </div>
      ))}
    </div>
  );
}