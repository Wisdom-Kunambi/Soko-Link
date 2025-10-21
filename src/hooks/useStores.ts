import React, { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  fetch("https://api.sokolink.store/api/v1/products?page=1")
    .then((res) => res.json())
    .then((data) => {
      console.log("API response:", data.message);
      console.log("API response:", data.data.data);
      // find where the product list actually is
      const productsArray =
        Array.isArray(data.data.data)
          ? data.data.data
          : [];

      setProducts(productsArray);
      setLoading(false);
    })
    .catch((err) => {
      console.error(err);
      setError(err.message);
      setLoading(false);
    });
}, []);

};

export default Products;
