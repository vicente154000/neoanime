import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="appShell">
      <div className="appFrame">
        <header className="topBar" role="banner">
          <NavLink to="/" className="topBrand" aria-label="Ir a inicio">
            <span className="topBrandMark">N</span>
            <span className="topBrandText">NEOANIME</span>
          </NavLink>

          <NavLink
            to="/anime"
            className="topAction"
            aria-label="Buscar y explorar"
          >
            🔎
          </NavLink>
        </header>

        <main className="appContent" role="main">
          <Outlet />
        </main>

        <nav className="bottomNavWrap" aria-label="Navegacion inferior">
          <div className="bottomNav">
            <NavLink to="/" end className="bottomNavItem">
              🏠
              <span>HOME</span>
            </NavLink>

            <NavLink to="/anime" className="bottomNavItem">
              🔎
              <span>BROWSE</span>
            </NavLink>

            <NavLink to="/anime/profile" className="bottomNavItem">
              👤
              <span>PROFILE</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </div>
  );
}
