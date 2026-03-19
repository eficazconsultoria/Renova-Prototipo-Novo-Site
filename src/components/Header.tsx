import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, User, ShoppingCart } from "lucide-react";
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
  const [openCategory, setOpenCategory] = useState<string | null>(null);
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
        <Link to="/" className="shrink-0">
          <img src="/src/assets/logo-renova.png" alt="Renova Ecopeças" className="h-10 md:h-12 w-auto" />
        </Link>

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

        <div className="hidden md:flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted">
            <User size={20} />
            <span className="font-body text-xs hidden lg:inline">Entrar</span>
          </button>
          <button className="relative flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted">
            <ShoppingCart size={20} />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">0</span>
          </button>
        </div>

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

      {/* Category bar with dropdowns */}
      <div className="border-t border-border overflow-x-auto overflow-y-visible scrollbar-hide" style={{ overflow: 'visible', overflowX: 'auto' }}>
        <div className="container flex items-center gap-0 py-0">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="relative shrink-0"
              onMouseEnter={() => setOpenCategory(cat.id)}
              onMouseLeave={() => setOpenCategory(null)}
            >
              <Link
                to={`/categoria/${cat.slug}`}
                className={`flex items-center gap-1.5 px-3 py-2.5 font-body text-xs transition-colors whitespace-nowrap ${
                  openCategory === cat.id
                    ? "text-primary bg-muted"
                    : "text-muted-foreground hover:text-primary hover:bg-muted"
                }`}
              >
                <CategoryIcon name={cat.icon} size={14} />
                <span>{cat.name}</span>
              </Link>

              {openCategory === cat.id && cat.subcategories && cat.subcategories.length > 0 && (
                <div className="absolute top-full left-0 z-50 min-w-[220px] bg-card rounded-b-lg shadow-elevated border border-border border-t-2 border-t-primary py-1">
                  {cat.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      to={`/busca?q=${encodeURIComponent(sub)}`}
                      className="block px-4 py-2 font-body text-sm text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-card animate-slide-in max-h-[70vh] overflow-y-auto">
          <nav className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link key={link.label} to={link.href} onClick={() => setMobileMenuOpen(false)} className="font-body text-sm text-foreground hover:text-primary py-1">
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border pt-3 mt-1">
              <p className="font-heading text-xs text-muted-foreground uppercase tracking-wider mb-2">Categorias</p>
              {categories.map((cat) => (
                <div key={cat.id}>
                  <button
                    onClick={() => setOpenCategory(openCategory === cat.id ? null : cat.id)}
                    className="w-full flex items-center justify-between py-2 font-body text-sm text-foreground hover:text-primary"
                  >
                    <span className="flex items-center gap-2">
                      <CategoryIcon name={cat.icon} size={14} />
                      {cat.name}
                    </span>
                    <span className={`text-xs transition-transform ${openCategory === cat.id ? "rotate-90" : ""}`}>▶</span>
                  </button>
                  {openCategory === cat.id && cat.subcategories && (
                    <div className="pl-6 pb-2 space-y-1">
                      {cat.subcategories.map((sub) => (
                        <Link
                          key={sub}
                          to={`/busca?q=${encodeURIComponent(sub)}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block font-body text-sm text-muted-foreground hover:text-primary py-1"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
