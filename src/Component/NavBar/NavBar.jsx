import { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/images/freshcart-logo.svg";
import { tokenContext } from "../../context/AuthContext";
import { CartContextProvider } from "../../context/CartContext";

export default function NavBar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleLogOut() {
    localStorage.removeItem("tkn");
    setUseToken(null);
    navigate("login");
  }

  const { token, setUseToken } = useContext(tokenContext);
  const { numOfProducts } = useContext(CartContextProvider);

  const navLinkStyle = ({ isActive }) =>
    `text-sm font-medium transition-all duration-300 ${
      isActive ? "text-purple-700" : "text-gray-600 hover:text-purple-600"
    }`;

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <Link to="/home">
            <img src={logo} alt="FreshCart" className="w-32" />
          </Link>

          {token && (
            <ul className="hidden md:flex items-center gap-7">
              <li>
                <NavLink to="home" className={navLinkStyle}>
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="product" className={navLinkStyle}>
                  Products
                </NavLink>
              </li>

              <li>
                <NavLink to="categories" className={navLinkStyle}>
                  Categories
                </NavLink>
              </li>

              <li>
                <NavLink to="brands" className={navLinkStyle}>
                  Brands
                </NavLink>
              </li>
              <li>
                <NavLink to="allorders" className={navLinkStyle}>
                  My Order
                </NavLink>
              </li>
            </ul>
          )}
        </div>

        <div className="flex items-center gap-5">
          <ul className="hidden sm:flex items-center gap-4 text-gray-500">
            <li>
              <i className="fa-brands fa-facebook-f cursor-pointer hover:text-purple-600 transition"></i>
            </li>
            <li>
              <i className="fa-brands fa-twitter cursor-pointer hover:text-purple-600 transition"></i>
            </li>
            <li>
              <i className="fa-brands fa-behance cursor-pointer hover:text-purple-600 transition"></i>
            </li>
            <li>
              <i className="fa-brands fa-linkedin cursor-pointer hover:text-purple-600 transition"></i>
            </li>
          </ul>

          {token ? (
            <ul className="flex items-center gap-4">
              <li>
                <button
                  onClick={handleLogOut}
                  className="text-sm font-medium text-gray-600 hover:text-red-500 transition"
                >
                  Logout
                </button>
              </li>

              <li>
                <NavLink
                  to="/cart"
                  className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-300"
                >
                  <i className="fa-solid fa-cart-shopping text-lg"></i>

                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-purple-600 text-white text-xs font-bold border-2 border-white">
                    {numOfProducts}
                  </span>
                </NavLink>
              </li>
            </ul>
          ) : (
            <ul className="flex items-center gap-4">
              <li>
                <NavLink
                  to="/register"
                  className="text-sm font-medium text-gray-600 hover:text-purple-600 transition"
                >
                  Register
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/login"
                  className="bg-purple-600 text-white px-5 py-2 rounded-xl text-sm font-medium hover:bg-purple-700 transition shadow-sm"
                >
                  Login
                </NavLink>
              </li>
            </ul>
          )}

          {token && (
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-10 h-10 rounded-xl bg-purple-50 text-purple-600 hover:bg-purple-600 hover:text-white transition"
            >
              <i
                className={`fa-solid ${
                  isMenuOpen ? "fa-xmark" : "fa-bars"
                } text-xl`}
              ></i>
            </button>
          )}
        </div>
      </div>

      {token && isMenuOpen && (
        <ul className="md:hidden flex flex-col gap-4 px-6 py-5 bg-white border-t border-gray-100 shadow-md">
          <li>
            <NavLink
              to="home"
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="product"
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              Products
            </NavLink>
          </li>

          <li>
            <NavLink
              to="categories"
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              Categories
            </NavLink>
          </li>

          <li>
            <NavLink
              to="brands"
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              Brands
            </NavLink>
          </li>

          <li>
            <NavLink
              to="allorders"
              className={navLinkStyle}
              onClick={() => setIsMenuOpen(false)}
            >
              My Order
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  );
}
