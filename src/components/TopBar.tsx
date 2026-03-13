import { Phone, Mail } from "lucide-react";

const TopBar = () => (
  <div className="bg-[#e6e6e6] text-xs py-1.5">
    <div className="container flex items-center justify-between">
      <img 
        src="/src/assets/logo-porto.png" 
        alt="Uma empresa Porto Seguro" 
        className="h-5 w-auto" 
      />
      <div className="flex items-center gap-4 text-gray-dark">
        <a href="tel:1140042532" className="flex items-center gap-1 hover:opacity-70 transition-opacity">
          <Phone size={12} /> <span className="hidden sm:inline">(11) 4004-2532</span>
        </a>
        <a href="mailto:contato@renovaecopecas.com.br" className="hidden md:flex items-center gap-1 hover:opacity-70 transition-opacity">
          <Mail size={12} /> contato@renovaecopecas.com.br
        </a>
      </div>
    </div>
  </div>
);

export default TopBar;
