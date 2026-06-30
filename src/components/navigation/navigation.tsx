import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import style from "./nav.module.scss";

const Navigation = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (
      path === "/" &&
      (location.pathname === "/" || location.pathname === "/home")
    )
      return true;
    return location.pathname === path;
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  const menuItems = [
    { path: "/", label: "Home" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/shop", label: "Shop" },
    { path: "/about", label: "About" },
  ];

  return (
    <>
      <div className={style.navbar}>
        <button className={style.hamburgerButton} onClick={toggleMenu}>
          <img
            src={
              menuOpen ? "/images/Elements-29.png" : "/images/Elements-28.png"
            }
            alt={menuOpen ? "Close" : "Menu"}
            className={style.hamburgerIcon}
          />
        </button>
        <a href="/">
          <img src="/images/Logo2-46.png" alt="Logo" className={style.logo} />
        </a>
      </div>

      {menuOpen && <div className={style.overlay} onClick={closeMenu} />}

      <nav className={`${style.nav} ${menuOpen ? style.open : ""}`}>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={style.menuItem}
            style={{ color: isActive(item.path) ? "#000000" : "#666666" }}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
};

export default Navigation;
