export default function ListHeader(props) {
    return (
        <div>
            <h1>{props.title}</h1>
            <button type="button" href="#">Shop the collection →</button>
        </div>
    );
}