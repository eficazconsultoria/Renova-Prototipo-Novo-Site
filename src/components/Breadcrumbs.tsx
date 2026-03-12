import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface Props {
  items: { label: string; href?: string }[];
}

const Breadcrumbs = ({ items }: Props) => (
  <nav className="font-body text-xs text-muted-foreground flex items-center gap-1 flex-wrap py-3">
    <Link to="/" className="hover:text-primary transition-colors">Início</Link>
    {items.map((item, i) => (
      <span key={i} className="flex items-center gap-1">
        <ChevronRight size={12} />
        {item.href ? (
          <Link to={item.href} className="hover:text-primary transition-colors">{item.label}</Link>
        ) : (
          <span className="text-foreground">{item.label}</span>
        )}
      </span>
    ))}
  </nav>
);

export default Breadcrumbs;
