import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    desc: "",
    img: ""
  });

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/products",
        product
      );

      console.log("ADDED:", res.data);
      alert("Product Added Successfully");

      // reset form
      setProduct({
        name: "",
        category: "",
        desc: "",
        img: ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Add Product</h2>

      {/* NAME */}
      <input
        placeholder="Name"
        value={product.name}
        onChange={(e) =>
          setProduct({ ...product, name: e.target.value })
        }
      />

      {/* ✅ CATEGORY DROPDOWN (FIXED) */}
      <select
        value={product.category}
        onChange={(e) =>
          setProduct({ ...product, category: e.target.value })
        }
      >
        <option value="">Select Category</option>
        <option value="Heat Treatment Fixtures">Heat Treatment Fixtures</option>
        <option value="Rollers & Radiant Tubes">Rollers & Radiant Tubes</option>
        <option value="Food Machinery Parts">Food Machinery Parts</option>
        <option value="Separators & Decanters">Separators & Decanters</option>
        <option value="Galvanizing Line Spares">Galvanizing Line Spares</option>
        <option value="Petrochemical Industry">Petrochemical Industry</option>
        <option value="Cement Industry">Cement Industry</option>
      </select>

      {/* DESCRIPTION */}
      <input
        placeholder="Description"
        value={product.desc}
        onChange={(e) =>
          setProduct({ ...product, desc: e.target.value })
        }
      />

      {/* IMAGE */}
      <input
        placeholder="Image URL"
        value={product.img}
        onChange={(e) =>
          setProduct({ ...product, img: e.target.value })
        }
      />

      <button onClick={handleSubmit}>Add Product</button>
    </div>
  );
}