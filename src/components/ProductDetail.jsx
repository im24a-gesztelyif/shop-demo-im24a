import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
    const { id } = useParams();
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then(r => r.json())
            .then(setData)
            .catch(() => setData(null))
    }, [id])

    if (!data) return <p>Product not found :(</p>

    return (
        <article className="p-4">
            <img src={data.thumbnail} alt={data.title} className="rounded mb-4" />
            <h1 className="text-2xl font-semibold">{data.title}</h1>
            <p className="text-gray-500">{data.category}</p>
            <p className="mt-2">${data.price}</p>
            <p className="mt-4">{data.description}</p>
        </article>
    )
}
