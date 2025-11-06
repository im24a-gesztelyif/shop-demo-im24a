import { useEffect, useState } from "react";
import Product from "./product";
import ListHeader from "./ListHeader";

export default function ProductList() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        fetch("https://dummyjson.com/products")
            .then((r) => r.json())
            .then((d) => setItems(d.products || []))
            .catch(() => setItems([]))
    }, []);

    return (
        <div className="ProductList">
            <ListHeader className="ListHeader" title="Trending Products"/>

            <div className="Products">
                {items.map((p) => (
                    <Product 
                        key={p.id}
                        title={p.title}
                        variant={p.category}
                        price={`CHF ${p.price}`}
                        image={p.thumbnail}
                    />
                ))}
            </div>
        </div>
        
    );
}