import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { categories, manufacturers } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";

const sortOptions = [
  { value: "relevance", label: "Relevância" },
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
  { value: "discount", label: "Maior desconto" },
];

const SearchPage = () => {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const [localQuery, setLocalQuery] = useState(query);
  const [sort, setSort] = useState("relevance");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedManufacturer, setSelectedManufacturer] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParams({ q: localQuery });
  };

  const results = useMemo(() => {
    let filtered = products;
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.manufacturer.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategory) filtered = filtered.filter((p) => p.category === selectedCategory);
    if (selectedManufacturer) filtered = filtered.filter((p) => p.manufacturer === selectedManufacturer);

    if (sort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "discount") filtered = [...filtered].sort((a, b) => b.discount - a.discount);

    return filtered;
  }, [query, sort, selectedCategory, selectedManufacturer]);

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Categoria</h3>
        <ul className="space-y-1.5">
          <li>
            <button onClick={() => setSelectedCategory(null)} className={`font-body text-sm w-full text-left px-2 py-1 rounded transition-colors ${!selectedCategory ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
              Todas
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button onClick={() => setSelectedCategory(c.name)} className={`font-body text-sm w-full text-left px-2 py-1 rounded transition-colors ${selectedCategory === c.name ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Montadora</h3>
        <ul className="space-y-1.5">
          <li>
            <button onClick={() => setSelectedManufacturer(null)} className={`font-body text-sm w-full text-left px-2 py-1 rounded transition-colors ${!selectedManufacturer ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
              Todas
            </button>
          </li>
          {manufacturers.map((m) => (
            <li key={m.id}>
              <button onClick={() => setSelectedManufacturer(m.name)} className={`font-body text-sm w-full text-left px-2 py-1 rounded transition-colors ${selectedManufacturer === m.name ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
                {m.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Condição</h3>
        <ul className="space-y-1.5 font-body text-sm text-muted-foreground">
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Usado - Testado</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Usado - Revisado</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Usado - Bom estado</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Usado - Perfeito estado</button></li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="container py-4">
      <Breadcrumbs items={[{ label: "Busca" }]} />

      {/* Search bar */}
      <form onSubmit={handleSearch} className="relative mb-6 max-w-2xl">
        <input
          type="text"
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
          placeholder="Buscar peças..."
          className="w-full h-12 pl-4 pr-12 rounded-lg border border-border bg-card font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button type="submit" className="absolute right-1 top-1 h-10 w-10 rounded-md bg-primary text-primary-foreground flex items-center justify-center">
          <Search size={18} />
        </button>
      </form>

      <div className="flex items-center justify-between mb-4">
        <p className="font-body text-sm text-muted-foreground">
          {results.length} resultado{results.length !== 1 ? "s" : ""} {query ? `para "${query}"` : ""}
        </p>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowFilters(!showFilters)} className="lg:hidden flex items-center gap-1.5 font-body text-sm text-foreground">
            <SlidersHorizontal size={16} /> Filtros
          </button>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="font-body text-sm border border-border rounded-md px-3 py-1.5 bg-card focus:outline-none focus:ring-1 focus:ring-primary">
            {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <FilterSidebar />
        </aside>

        {/* Mobile filters */}
        {showFilters && (
          <div className="fixed inset-0 z-50 bg-foreground/50 lg:hidden" onClick={() => setShowFilters(false)}>
            <div className="absolute left-0 top-0 bottom-0 w-72 bg-card p-6 overflow-y-auto animate-slide-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-lg">Filtros</h2>
                <button onClick={() => setShowFilters(false)}><X size={20} /></button>
              </div>
              <FilterSidebar />
            </div>
          </div>
        )}

        {/* Results */}
        <div className="flex-1">
          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="text-center py-20">
              <Search size={48} className="mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="font-heading text-xl text-foreground mb-2">Nenhum resultado encontrado</h3>
              <p className="font-body text-sm text-muted-foreground">Tente buscar com termos diferentes ou navegue pelas categorias.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
