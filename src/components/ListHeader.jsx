export default function ListHeader({
    title,
    searchValue = "",
    onSearchChange = () => {},
    onSearch = () => {},
}) {
    return (
        <div className="p-2 flex items-center justify-between">
            <h1 className="text-2xl font-semibold">{title}</h1>

            <div className="flex w-full sm:w-auto items-center gap-2">
                <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSearch()}
                    className="flex-1 sm:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none"
                    placeholder="Search products"
                />
                <button
                    type="button"
                    onClick={onSearch}
                    className="px-4 py-2 rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                    Search
                </button>
            </div>
            <a href="#" className="text-base font-medium text-blue-600 hover:text-blue-700">Shop the collection →</a>
            <input name="myInput"></input>
        </div>
    );
}