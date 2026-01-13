import { Link } from "react-router-dom";
import logo from "../../assets/icons/logo.png";

function Navbar() {
  return (
    <nav className="bg-black px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src={logo} alt="ClickKart Logo" className="h-10 w-auto" />
        <span className="text-white text-xl font-bold">ClickKart</span>
      </div>

      <div className="flex gap-6 text-white font-medium">
        <Link to="/">Home</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;
