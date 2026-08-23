import { useEffect, useState } from "react";
import Product from "./Product";
import ListHeader from "./ListHeader";

const PAGE_SIZE = 12;

export default function ProductList() {
    const [items, setItems] = useState([]);
    const [query, setQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [page, setPage] = useState(0);
    const [total, setTotal] = useState(0);

    const fetchProducts = (pageIndex, searchTerm) => {
        const trimmed = searchTerm.trim();
        const skip = pageIndex * PAGE_SIZE;
        const isSearchingTerm = Boolean(trimmed);
        const baseUrl = isSearchingTerm
        ? `https://dummyjson.com/products/search?q=${trimmed}`
        : "https://dummyjson.com/products";
        const url = `${baseUrl}${isSearchingTerm ? "&" : "?"}limit=${PAGE_SIZE}&skip=${skip}`;

        setIsSearching(true);
        fetch(url)
            .then((r) => r.json())
            .then((d) => {
                setItems(d.products || []);
                setTotal(d.total || 0);
            })
            .catch(() => {
                setItems([]);
                setTotal(0);
            })
            .finally(() => setIsSearching(false));
    }

    useEffect(() => {
        fetchProducts(0, "");
    }, [])

    const runSearch = () => {
        setPage(0);
        fetchProducts(0, query);
    };

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

    const goPrev = () => {
        setPage((p) => {
            const next = Math.max(p - 1, 0)
            fetchProducts(next, query);
            return next;
        });
    };

    const goNext = () => {
        setPage((p) => {
            const next = Math.min(p + 1, totalPages - 1)
            fetchProducts(next, query);
            return next;
        });
    };

    return (
        <div className="ProductList">
            <ListHeader
                className="ListHeader mb-4"
                title="Trending Products"
                searchValue={query}
                onSearchChange={setQuery}
                onSearch={runSearch}
                isSearching={isSearching}
            />

            <div className="Products p-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map((p) => (
                    <Product 
                        key={p.id}
                        id={p.id}
                        title={p.title}
                        variant={p.category}
                        price={`$${p.price}`}
                        image={p.thumbnail}
                    />
                ))}
            </div>
            <div className="flex items-center gap-3 mt-4">
                <button
                onClick={goPrev}
                disabled={page === 0 || isSearching}
                className="px-3 py-2 rounded border disabled:opacity-60"
                >
                Prev
                </button>
                <span>
                Page {page + 1} of {totalPages}
                </span>
                <button
                onClick={goNext}
                disabled={page >= totalPages - 1 || isSearching}
                className="px-3 py-2 rounded border disabled:opacity-60"
                >
                Next
                </button>
            </div>
        </div>
    );
}
