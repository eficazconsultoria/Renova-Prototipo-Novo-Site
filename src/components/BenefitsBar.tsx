import { benefits } from "@/data/categories";
import CategoryIcon from "./CategoryIcon";

const BenefitsBar = () => (
  <section className="bg-card border-y border-border py-4 md:py-6">
    <div className="container">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {benefits.map((b) => (
          <div key={b.title} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <CategoryIcon name={b.icon} size={18} className="text-primary" />
            </div>
            <div>
              <p className="font-heading text-xs md:text-sm text-foreground leading-tight">{b.title}</p>
              <p className="font-body text-[10px] md:text-xs text-muted-foreground">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsBar;
