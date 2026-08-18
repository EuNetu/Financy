import { Link, NavLink } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { ME, type MeData } from "@/graphql/queries";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.svg";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/transactions", label: "Transações", end: false },
  { to: "/categories", label: "Categorias", end: false },
];

export function Header() {
  const { data } = useQuery<MeData>(ME);

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-4">
        <Link to="/" aria-label="Financy">
          <img src={logo} alt="Financy" className="h-8" />
        </Link>
        <nav className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  "text-sm transition-colors",
                  isActive
                    ? "font-semibold text-brand-base"
                    : "text-gray-600 hover:text-gray-800"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/profile" aria-label="Perfil">
          <Avatar name={data?.me.name ?? ""} />
        </Link>
      </div>
    </header>
  );
}
