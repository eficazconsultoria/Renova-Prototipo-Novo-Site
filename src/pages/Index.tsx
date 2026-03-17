import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, ArrowRight, Leaf, Recycle, ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { categories, manufacturers, banners } from "@/data/categories";
import ProductCard from "@/components/ProductCard";
import BenefitsBar from "@/components/BenefitsBar";
import CategoryIcon from "@/components/CategoryIcon";

const Home = () => {
  const [heroSearch, setHeroSearch] = useState("");
  const navigate = useNavigate();

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) navigate(`/busca?q=${encodeURIComponent(heroSearch.trim())}`);
  };

  const popularProducts = products.filter((p) => p.popular);
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-green-radial text-primary-foreground py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L60 30L30 60L0 30z' fill='%23fff' fill-opacity='0.05'/%3E%3C/svg%3E\")" }} />
        <div className="container relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="font-body text-sm md:text-base opacity-80">Uma empresa do grupo</span>
          <img src="/src/assets/logo-porto.png" alt="Porto Seguro" className="h-5 md:h-6 w-auto opacity-90" />
        </div>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-none">
            PEÇAS USADAS<br />COM GARANTIA
          </h1>
          <p className="font-body text-base md:text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Procedência comprovada, rastreabilidade total e até 40% de economia. Sustentabilidade no seu motor.
          </p>
          <form onSubmit={handleHeroSearch} className="max-w-xl mx-auto relative">
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder="O que você está procurando? Ex: Farol Corolla 2020"
              className="w-full h-14 pl-5 pr-14 rounded-xl font-body text-foreground text-sm md:text-base shadow-elevated focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
            />
            <button type="submit" className="absolute right-1.5 top-1.5 h-11 w-11 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary-dark transition-colors">
              <Search size={20} />
            </button>
          </form>
        </div>
      </section>

      {/* Benefits */}
      <BenefitsBar />

      {/* Categories Grid */}
      <section className="container py-12 md:py-16">
        <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-8 text-center">Busque por Categoria</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/categoria/${cat.slug}`}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <CategoryIcon name={cat.icon} size={20} className="text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <span className="font-body text-[11px] text-center text-foreground leading-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Manufacturers */}
      <section className="bg-muted py-10 md:py-14">
        <div className="container">
          <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-8 text-center">Montadoras</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {manufacturers.map((m) => (
              <Link
                key={m.id}
                to={`/busca?q=${m.name}`}
                className="flex flex-col items-center justify-center h-20 gap-1.5 rounded-lg bg-card shadow-card hover:shadow-card-hover hover:border-primary border border-transparent transition-all"
              >
                <img src={m.logo} alt={m.name} className="h-8 w-8 object-contain" />
                <span className="font-body text-xs text-muted-foreground">{m.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl md:text-3xl text-foreground">Mais Procurados</h2>
          <Link to="/busca?q=" className="font-body text-sm text-primary flex items-center gap-1 hover:underline">
            Ver todos <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {popularProducts.slice(0, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="bg-gradient-dark text-primary-foreground py-12 md:py-16">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-4">ATÉ 40% DE DESCONTO</h2>
          <p className="font-body text-base md:text-lg opacity-80 mb-6 max-w-lg mx-auto">
            Peças recicladas com 100% de garantia e procedência. Economia real com sustentabilidade.
          </p>
          <Link
            to="/busca?q="
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary text-primary-foreground font-heading text-sm font-bold hover:bg-primary-light transition-colors"
          >
            Ver ofertas <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="container py-12 md:py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-2xl md:text-3xl text-foreground">Em Destaque</h2>
          <Link to="/busca?q=" className="font-body text-sm text-primary flex items-center gap-1 hover:underline">
            Ver todos <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {featuredProducts.slice(0, 10).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Sustainability */}
      <section id="sustentabilidade" className="bg-gradient-green-radial text-primary-foreground py-12 md:py-20">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-body text-sm opacity-80 mb-2 flex items-center gap-2">
              <Leaf size={16} /> Sustentabilidade
            </p>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4 leading-tight">PEÇAS REAPROVEITADAS,<br />PLANETA PRESERVADO</h2>
            <p className="font-body text-sm md:text-base opacity-90 leading-relaxed mb-6">
              Na Renova Ecopeças, acreditamos que a reciclagem automotiva é o caminho para um futuro mais sustentável. 
              Cada veículo reciclado ganha uma nova vida através das suas peças, com garantia de qualidade e rastreabilidade em cada etapa do processo.
            </p>
            <div className="flex gap-6">
              <div className="text-center">
                <p className="font-heading text-3xl font-extrabold">+50K</p>
                <p className="font-body text-xs opacity-70">Peças recicladas</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl font-extrabold">100%</p>
                <p className="font-body text-xs opacity-70">Rastreabilidade</p>
              </div>
              <div className="text-center">
                <p className="font-heading text-3xl font-extrabold">90</p>
                <p className="font-body text-xs opacity-70">Dias de garantia</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-primary-foreground/10 flex items-center justify-center">
              <Recycle size={96} className="opacity-30" />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="contato" className="container py-12 md:py-16">
        <div className="bg-card rounded-2xl shadow-card p-8 md:p-12 text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl md:text-3xl text-foreground mb-3">Fique por Dentro</h2>
          <p className="font-body text-sm text-muted-foreground mb-6">Receba ofertas exclusivas e novidades da Renova Ecopeças.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 h-11 px-4 rounded-lg border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" className="h-11 px-6 rounded-lg bg-primary text-primary-foreground font-heading text-sm font-bold hover:bg-primary-dark transition-colors">
              Cadastrar
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
