import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { Eye } from "lucide-react";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const mainImage = product.images?.[0] || `https://placehold.co/400x300/f5f5f5/999?text=${encodeURIComponent(product.name.split(" ").slice(0, 3).join("+"))}`;

  return (
    <Link
      to={`/produto/${product.slug}`}
      className="group block bg-card rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
        <img
          src={mainImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.discount > 0 && (
          <span className="absolute top-2 left-2 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-heading text-xs font-bold">
            -{product.discount}%
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-3 md:p-4">
        <p className="font-body text-[10px] text-muted-foreground uppercase tracking-wider mb-1">{product.manufacturer} · {product.year}</p>
        <h3 className="font-heading text-sm md:text-[15px] leading-tight text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        {product.oldPrice > product.price && (
          <p className="font-body text-xs text-muted-foreground line-through">
            R$ {product.oldPrice.toFixed(2).replace(".", ",")}
          </p>
        )}

        <p className="font-heading text-lg md:text-xl text-primary font-bold leading-tight">
          R$ {product.price.toFixed(2).replace(".", ",")}
        </p>

        <p className="font-body text-[11px] text-muted-foreground mt-0.5">
          {product.installments}
        </p>

        <div className="mt-3 flex items-center justify-center gap-2 py-2 rounded-md bg-primary text-primary-foreground font-body text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          <Eye size={14} />
          Ver peça
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
