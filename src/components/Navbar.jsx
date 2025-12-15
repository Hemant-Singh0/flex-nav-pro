import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Sling as Hamburger } from "hamburger-react";
import NavItem from "./NavItem";
import { logout } from "../store/Slice/authSlice";

const Navbar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const dispatch = useDispatch();

  const isAuth = useSelector((state) => state.auth.isAuth);

  const handleLogout = () => {
    dispatch(logout());
    setIsNavOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">FlexSpace</div>

      <ul className="nav-links">
        {isAuth ? (
          <>
            <NavItem to="/" text="Home" />
            <NavItem to="/products" text="Products" />
            <NavItem to="/services" text="Services" />
            <NavItem to="/user" text="User" />

            <li className="nav-link logout-btn" onClick={handleLogout}>
              Logout
            </li>
          </>
        ) : (
          <NavItem to="/login" text="Login" />
        )}
      </ul>

      <div className="hamburger-wrapper">
        <Hamburger toggled={isNavOpen} toggle={setIsNavOpen} size={20} />
      </div>

      {isNavOpen && (
        <ul className="mobile-menu">
          {isAuth ? (
            <>
              <NavItem to="/" text="Home" />
              <NavItem to="/products" text="Products" />
              <NavItem to="/services" text="Services" />
              <NavItem to="/user" text="User" />

              <li className="nav-link logout-btn" onClick={handleLogout}>
                Logout
              </li>
            </>
          ) : (
            <NavItem to="/login" text="Login" />
          )}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
