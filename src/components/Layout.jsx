import { NavLink, Outlet } from "react-router-dom";
import IconSVG from "./IconSVG";

export default function Layout() {
  return (
    <div className="appShell">
      <div className="appFrame">
        <header className="topBar" role="banner">
          <NavLink to="/" className="topBrand" aria-label="Ir a inicio">
            <span className="topBrandText">NEOANIME</span>
          </NavLink>
          <NavLink to="/anime" className="topAction" aria-label="Buscar y explorar">
            <IconSVG name="search" className="searchIcon" />
          </NavLink>
        </header>

        <main className="appContent" role="main">
          <Outlet />
        </main>

        <nav className="bottomNavWrap" aria-label="Navegacion inferior">
          <div className="bottomNav">
            <NavLink to="/" end className="bottomNavItem">
              <IconSVG name="home" />
              <span>HOME</span>
            </NavLink>

            <NavLink to="/anime" end className="bottomNavItem">
              <IconSVG name="browse" />
              <span>BROWSE</span>
            </NavLink>

            <NavLink to="/anime/profile" className="bottomNavItem">
              <IconSVG name="profile" />
              <span>PROFILE</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </div>
  );
}
