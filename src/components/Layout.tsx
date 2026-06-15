import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" to="/">Classic Cuts Barber</Link>
        <nav>
          <Link to="/catalog">Services</Link>
          <Link to="/book">Book</Link>
          <Link to="/login">Account</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}
