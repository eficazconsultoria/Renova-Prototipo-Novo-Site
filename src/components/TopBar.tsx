import { Link } from "react-router-dom";
import { Search, Phone, Mail, MapPin } from "lucide-react";

const TopBar = () => (
  <div className="bg-gray-dark text-primary-foreground text-xs py-1.5">
    <div className="container flex items-center justify-between">
      <span className="hidden sm:inline font-body opacity-80">Uma empresa do grupo <strong>Porto Seguro</strong></span>
      <span className="sm:hidden font-body opacity-80 text-[11px]">Grupo Porto Seguro</span>
      <div className="flex items-center gap-4 opacity-80">
        <a href="tel:1140042532" className="flex items-center gap-1 hover:opacity-100 transition-opacity">
          <Phone size={12} /> <span className="hidden sm:inline">(11) 4004-2532</span>
        </a>
        <a href="mailto:contato@renovaecopecas.com.br" className="hidden md:flex items-center gap-1 hover:opacity-100 transition-opacity">
          <Mail size={12} /> contato@renovaecopecas.com.br
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
