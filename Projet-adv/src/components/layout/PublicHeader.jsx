import { Menu, Search } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import BackButton from "../ui/BackButton";
import Button from "../ui/Button";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/speakers", label: "Speakers" },
  { to: "/agenda", label: "Agenda" },
  { to: "/committee", label: "Committee" },
  { to: "/explorer", label: "Explorer" },
];

export default function PublicHeader({ ctaLabel = "Register", ctaTo = "/register", showBackButton = false }) {
  return (
    <header className="border-b border-line bg-white">
      <div className="content-wrap flex h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {showBackButton ? <BackButton /> : null}
          <Link to="/" className="font-headline text-lg font-extrabold text-primary">
            ISCP2024
          </Link>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-label text-sm transition ${isActive ? "text-primary" : "text-soft hover:text-primary"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="font-label text-sm font-medium text-soft transition hover:text-primary">
            Login
          </Link>
          <Link to="/register" className="font-label text-sm font-medium text-soft transition hover:text-primary">
            Sign Up
          </Link>
          <Link to="/submit-paper" className="font-label text-sm font-medium text-soft transition hover:text-primary">
            Submit Paper
          </Link>
          <Link to={ctaTo}>
            <Button size="sm" className="rounded-lg">
              {ctaLabel}
            </Button>
          </Link>
        </div>
        <div className="flex items-center gap-3 md:hidden">
          <Search size={18} />
          <Menu size={20} />
        </div>
      </div>
    </header>
  );
}
