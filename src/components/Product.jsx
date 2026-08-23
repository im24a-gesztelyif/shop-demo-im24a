import { Link } from "react-router-dom";

export default function Product({ id, title, variant, price, image }) {
    return (
    <div className="p-3">
      <Link to={`/products/${id}`}>
        <img src={image || "https://placehold.co/300"} alt={title} className="bg-gray-100 rounded-md" />
      </Link>
      <p className="text-base">{title}</p>
      <p className="text-gray-400 text-sm">{variant}</p>
      <p className="font-medium">{price}</p>
    </div>
  );
}
