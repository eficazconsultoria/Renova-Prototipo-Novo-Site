import { useState } from "react";
import { useParams } from "react-router-dom";
import { ShieldCheck, FileCheck, Truck, ChevronRight, Phone } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Breadcrumbs from "@/components/Breadcrumbs";

const ProductPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [cep, setCep] = useState("");

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="font-heading text-2xl text-foreground mb-2">Produto não encontrado</h1>
        <p className="font-body text-sm text-muted-foreground">O produto solicitado não existe ou foi removido.</p>
      </div>
    );
  }

  const similarProducts = products.filter((p) => product.similarIds.includes(p.id));
  const mainImg = `https://placehold.co/600x450/f5f5f5/999?text=${encodeURIComponent(product.name.split(" ").slice(0, 3).join("+"))}`;
  const thumbs = [mainImg, `https://placehold.co/600x450/f0f0f0/888?text=Ângulo+2`, `https://placehold.co/600x450/ebebeb/777?text=Detalhe`];

  return (
    <div className="container py-4">
      <Breadcrumbs items={[
        { label: product.category, href: `/categoria/${product.category.toLowerCase().replace(/ /g, "-")}` },
        { label: product.name },
      ]} />

      <div className="grid lg:grid-cols-2 gap-8 mb-12">
        {/* Gallery */}
        <div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-3">
            <img src={thumbs[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex gap-2">
            {thumbs.map((t, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-primary' : 'border-border hover:border-primary/50'}`}
              >
                <img src={t} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="font-body text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {product.manufacturer} · {product.model} · {product.year}
          </p>
          <h1 className="font-heading text-2xl md:text-3xl text-foreground mb-1 leading-tight">{product.name}</h1>
          <p className="font-body text-xs text-muted-foreground mb-4">SKU: {product.sku} · {product.condition}</p>

          <div className="flex items-end gap-3 mb-1">
            {product.oldPrice > product.price && (
              <span className="font-body text-sm text-muted-foreground line-through">
                R$ {product.oldPrice.toFixed(2).replace(".", ",")}
              </span>
            )}
            {product.discount > 0 && (
              <span className="font-heading text-xs text-accent font-bold bg-accent/10 px-2 py-0.5 rounded">
                -{product.discount}% OFF
              </span>
            )}
          </div>
          <p className="font-heading text-3xl md:text-4xl text-primary font-extrabold mb-1">
            R$ {product.price.toFixed(2).replace(".", ",")}
          </p>
          <p className="font-body text-sm text-muted-foreground mb-6">{product.installments} sem juros</p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <button className="flex-1 h-12 rounded-lg bg-primary text-primary-foreground font-heading text-sm font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2">
              <Phone size={16} /> Solicitar Peça
            </button>
            <a
              href="https://wa.me/551140042532"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 rounded-lg border-2 border-primary text-primary font-heading text-sm font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
            >
              Entrar em Contato
            </a>
          </div>

          {/* Shipping mock */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <p className="font-heading text-xs text-foreground mb-2">Simular Frete</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={cep}
                onChange={(e) => setCep(e.target.value.replace(/\D/g, "").slice(0, 8))}
                placeholder="Digite seu CEP"
                className="flex-1 h-9 px-3 rounded-md border border-border bg-card font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button className="px-4 h-9 rounded-md bg-secondary text-secondary-foreground font-body text-xs font-semibold hover:bg-secondary/80 transition-colors">
                Calcular
              </button>
            </div>
            {cep.length === 8 && (
              <div className="mt-3 space-y-2 animate-fade-in">
                <div className="flex justify-between font-body text-sm">
                  <span className="flex items-center gap-2 text-foreground"><Truck size={14} className="text-primary" /> PAC</span>
                  <span className="text-foreground font-semibold">R$ 29,90 <span className="text-muted-foreground font-normal text-xs">· 5-8 dias</span></span>
                </div>
                <div className="flex justify-between font-body text-sm">
                  <span className="flex items-center gap-2 text-foreground"><Truck size={14} className="text-primary" /> SEDEX</span>
                  <span className="text-foreground font-semibold">R$ 49,90 <span className="text-muted-foreground font-normal text-xs">· 2-3 dias</span></span>
                </div>
              </div>
            )}
          </div>

          {/* Trust badges */}
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-primary" />
              <span className="font-body text-xs text-muted-foreground">Garantia {product.warranty}</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck size={18} className="text-primary" />
              <span className="font-body text-xs text-muted-foreground">Procedência</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description & Specs */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <h2 className="font-heading text-xl text-foreground mb-4">Descrição</h2>
          <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{product.description}</p>
          <div className="bg-primary/5 rounded-lg p-4 space-y-2">
            <p className="font-body text-sm"><strong className="text-foreground">Garantia:</strong> <span className="text-muted-foreground">{product.warranty}</span></p>
            <p className="font-body text-sm"><strong className="text-foreground">Procedência:</strong> <span className="text-muted-foreground">{product.origin}</span></p>
            <p className="font-body text-sm"><strong className="text-foreground">Rastreabilidade:</strong> <span className="text-muted-foreground">{product.traceability}</span></p>
          </div>
        </div>
        <div>
          <h2 className="font-heading text-xl text-foreground mb-4">Especificações Técnicas</h2>
          <div className="rounded-lg border border-border overflow-hidden">
            {Object.entries(product.specs).map(([key, val], i) => (
              <div key={key} className={`flex font-body text-sm ${i % 2 === 0 ? 'bg-muted' : 'bg-card'}`}>
                <span className="w-40 shrink-0 px-4 py-2.5 text-foreground font-medium">{key}</span>
                <span className="px-4 py-2.5 text-muted-foreground">{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trust block */}
      <div className="bg-gradient-green-radial text-primary-foreground rounded-2xl p-8 md:p-12 mb-12 text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-extrabold mb-3">COMPRE COM CONFIANÇA</h2>
        <p className="font-body text-sm opacity-90 max-w-lg mx-auto mb-6">
          A Renova Ecopeças é uma empresa do grupo Porto Seguro. Todas as peças possuem garantia, procedência comprovada e rastreabilidade total.
        </p>
        <div className="flex justify-center gap-8">
          <div className="text-center">
            <ShieldCheck size={28} className="mx-auto mb-1" />
            <p className="font-body text-xs opacity-80">Garantia</p>
          </div>
          <div className="text-center">
            <FileCheck size={28} className="mx-auto mb-1" />
            <p className="font-body text-xs opacity-80">Procedência</p>
          </div>
          <div className="text-center">
            <Truck size={28} className="mx-auto mb-1" />
            <p className="font-body text-xs opacity-80">Entrega nacional</p>
          </div>
        </div>
      </div>

      {/* Similar */}
      {similarProducts.length > 0 && (
        <section className="mb-12">
          <h2 className="font-heading text-xl md:text-2xl text-foreground mb-6">Produtos Similares</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {similarProducts.slice(0, 5).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductPage;
