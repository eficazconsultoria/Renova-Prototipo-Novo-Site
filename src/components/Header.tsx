import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { categories } from "@/data/categories";
import CategoryIcon from "./CategoryIcon";

const navLinks = [
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Peças Usadas", href: "/categoria/mecanica" },
  { label: "Valorização de Sucata", href: "#sustentabilidade" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/busca?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="bg-card shadow-card sticky top-0 z-50">
      {/* Main header */}
      <div className="container py-3 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <div className="flex flex-col items-start">
            <span className="font-heading text-2xl md:text-3xl font-extrabold text-primary leading-none tracking-tight">RENOVA</span>
            <span className="font-heading text-[10px] md:text-xs font-semibold text-secondary tracking-widest">ECOPEÇAS</span>
          </div>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-auto hidden md:flex">
          <div className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Busque por peça, modelo ou montadora..."
              className="w-full h-11 pl-4 pr-12 rounded-lg border border-border bg-muted font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
            <button type="submit" className="absolute right-1 top-1 h-9 w-10 flex items-center justify-center bg-primary text-primary-foreground rounded-md hover:bg-primary-dark transition-colors">
              <Search size={18} />
            </button>
          </div>
        </form>

        {/* Nav links desktop */}
        <nav className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link key={link.label} to={link.href} className="font-body text-sm text-muted-foreground hover:text-primary transition-colors whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden ml-auto text-foreground">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Busque por peça, modelo..."
            className="w-full h-10 pl-3 pr-10 rounded-lg border border-border bg-muted font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button type="submit" className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center bg-primary text-primary-foreground rounded-md">
            <Search size={16} />
          </button>
        </form>
      </div>

      {/* Category bar */}
      <div className="border-t border-border overflow-x-auto scrollbar-hide">
        <div className="container flex items-center gap-0 py-0">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categoria/${cat.slug}`}
              className="flex items-center gap-1.5 px-3 py-2.5 font-body text-xs text-muted-foreground hover:text-primary hover:bg-muted transition-colors whitespace-nowrap shrink-0"
            >
              <CategoryIcon name={cat.icon} size={14} />
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card animate-slide-in">
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.href} onClick={() => setMobileMenuOpen(false)} className="font-body text-sm text-foreground hover:text-primary py-1">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
