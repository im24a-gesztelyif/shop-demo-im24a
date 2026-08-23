import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="bg-blue-200 p-5 mt-5">
      <footer className="mx-5">
        <p className="font-semibold">Other Links</p>
        <Link to={`/about/`}>
          <p className="text-sm">About Us</p>
        </Link>
        <small>© 2025 Shop Demo</small>
      </footer>
    </div>
  );
}