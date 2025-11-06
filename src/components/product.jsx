export default function Product({ title, variant, price, image }) {
    return (
        <div>
            <img src={image || "https://placehold.co/300"} alt={title}/>
            <p>{title}</p>
            <p>{variant}</p>
            <p>{price}</p>
        </div>
    );
}