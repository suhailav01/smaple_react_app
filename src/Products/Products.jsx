
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    const location = useLocation();

    const searchText = location.state?.searchText || "";

    const getAllProducts = async () => {
        let response = await fetch(
            "http://127.0.0.1:8000/products"
        );

        let data = await response.json();

        setProducts(data);
    };

    useEffect(() => {
        getAllProducts();
    }, []);

    useEffect(() => {

        const filtered = products.filter((product) =>
            product.title.toLowerCase().includes(searchText.toLowerCase())
        );

        setFilteredProducts(filtered);

    }, [searchText, products]);

    return (
        <div>
            <h1>Products Page</h1>


            {filteredProducts.length > 0 ? (

                filteredProducts.map((product) => (

                    <div key={product.id}>
                        <h3>{product.title}</h3>

                        <img
                            width="200"
                            src={product.image}
                            alt={product.title}
                        />

                        <p>${product.price}</p>

                        <Link to={`/products/${product.id}`}>
                            <button>Product Details</button>
                        </Link>
                    </div>

                ))

            ) : (
                <h3>No Products Found</h3>
            )}

        </div>
    );
}
