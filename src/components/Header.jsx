import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-blue-200 mb-5">
      <div className="mx-5 flex items-center justify-between py-5">
        <Link to={`/`}>
          <h1 className="capitalize font-extrabold text-3xl">Shop Demo</h1>
        </Link>

        <nav className="flex items-center gap-4 text-base font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
        </nav>
      </div>
    </header>
  );
}