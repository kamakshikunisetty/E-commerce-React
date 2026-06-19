import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [limit, setLimit] = useState(20);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = products
    .filter((item) => {
      const searchMatch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "all" ||
        item.category === category;

      return searchMatch && categoryMatch;
    })
    .slice(0, limit);

  return (
    <div className="container">
      <h1>🛍️ ShopHub</h1>

      <div className="filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="electronics">
            Electronics
          </option>
          <option value="jewelery">
            Jewellery
          </option>
          <option value="men's clothing">
            Men's Clothing
          </option>
          <option value="women's clothing">
            Women's Clothing
          </option>
        </select>

        <select
          value={limit}
          onChange={(e) =>
            setLimit(Number(e.target.value))
          }
        >
          <option value="4">4 Products</option>
          <option value="8">8 Products</option>
          <option value="12">12 Products</option>
          <option value="16">16 Products</option>
          <option value="20">20 Products</option>
        </select>

      </div>

      <h3 className="count">
        Products Found: {filteredProducts.length}
      </h3>

      <div className="products">
        {filteredProducts.map((product) => (
          <div className="card" key={product.id}>

            <img
              src={product.image}
              alt={product.title}
            />

            <h3>{product.title}</h3>

            <p className="price">
              ${product.price}
            </p>

            <p className="category">
              {product.category}
            </p>

            <button>Add To Cart</button>

          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
