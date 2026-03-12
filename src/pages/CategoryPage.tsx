import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { products } from "@/data/products";
import { categories, manufacturers } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";

const ITEMS_PER_PAGE = 12;
const sortOptions = [
  { value: "relevance", label: "Relevância" },
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
  { value: "discount", label: "Maior desconto" },
];

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [sort, setSort] = useState("relevance");
  const [page, setPage] = useState(1);
  const [selectedManufacturer, setSelectedManufacturer] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const category = categories.find((c) => c.slug === slug);
  const categoryName = category?.name || slug || "";

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (!category) return true;
      return p.category.toLowerCase() === categoryName.toLowerCase();
    });
    if (selectedManufacturer) list = list.filter((p) => p.manufacturer === selectedManufacturer);

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "discount") list = [...list].sort((a, b) => b.discount - a.discount);

    return list;
  }, [categoryName, sort, selectedManufacturer, category]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Categorias</h3>
        <ul className="space-y-1.5">
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`/categoria/${c.slug}`} className={`font-body text-sm block px-2 py-1 rounded transition-colors ${c.slug === slug ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>
                {c.name} <span className="text-muted-foreground/50">({c.count})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Montadora</h3>
        <ul className="space-y-1.5">
          <li><button onClick={() => setSelectedManufacturer(null)} className={`font-body text-sm w-full text-left px-2 py-1 rounded ${!selectedManufacturer ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>Todas</button></li>
          {manufacturers.map((m) => (
            <li key={m.id}><button onClick={() => { setSelectedManufacturer(m.name); setPage(1); }} className={`font-body text-sm w-full text-left px-2 py-1 rounded ${selectedManufacturer === m.name ? 'text-primary font-semibold bg-primary/10' : 'text-muted-foreground hover:text-foreground'}`}>{m.name}</button></li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-heading text-sm text-foreground mb-3">Faixa de Preço</h3>
        <ul className="space-y-1.5 font-body text-sm text-muted-foreground">
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Até R$ 200</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">R$ 200 - R$ 500</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">R$ 500 - R$ 1.000</button></li>
          <li><button className="hover:text-foreground px-2 py-1 w-full text-left">Acima de R$ 1.000</button></li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="container py-4">
      <Breadcrumbs items={[{ label: categoryName }]} />
      <h1 className="font-heading text-2xl md:text-3xl text-foreground mb-6">{categoryName || "Todas as Peças"}</h1>

      <div className="flex items-center justify-between mb-4">
        <p className="font-body text-sm text-muted-foreground">{filtered.length} produto{filtered.length !== 1 ? "s" : ""}</p>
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
        <aside className="hidden lg:block w-60 shrink-0"><FilterSidebar /></aside>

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

        <div className="flex-1">
          {paged.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {paged.map((p) => <ProductCard key={p.id} product={p} />)}
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i}
                      onClick={() => { setPage(i + 1); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className={`w-9 h-9 rounded-md font-body text-sm transition-colors ${page === i + 1 ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground hover:bg-muted border border-border'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <Search size={48} className="mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="font-heading text-xl text-foreground mb-2">Nenhum produto encontrado</h3>
              <p className="font-body text-sm text-muted-foreground">Tente ajustar os filtros ou navegue por outra categoria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
