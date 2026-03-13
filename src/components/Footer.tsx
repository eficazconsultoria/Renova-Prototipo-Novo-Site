import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => (
  <footer className="bg-gray-dark text-primary-foreground">
    <div className="container py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {/* Brand */}
      <div>
        <div className="mb-4">
          <img src="/src/assets/logo-renova.png" alt="Renova Ecopeças" className="h-10 w-auto" />
        </div>
        <p className="font-body text-sm text-primary-foreground/70 leading-relaxed">
          Peças usadas automotivas com garantia, procedência e rastreabilidade.
        </p>
        <div className="mt-4 pt-4 border-t border-primary-foreground/10">
          <img src="/src/assets/logo-porto.png" alt="Uma empresa Porto Seguro" className="h-6 w-auto" />
        </div>
      </div>

      {/* Links */}
      <div>
        <h4 className="font-heading text-base mb-4 text-primary">Institucional</h4>
        <ul className="space-y-2 font-body text-sm text-primary-foreground/70">
          <li><Link to="/#quem-somos" className="hover:text-primary transition-colors">Quem Somos</Link></li>
          <li><Link to="/#sustentabilidade" className="hover:text-primary transition-colors">Sustentabilidade</Link></li>
          <li><Link to="/#duvidas" className="hover:text-primary transition-colors">Dúvidas Frequentes</Link></li>
          <li><Link to="/categoria/mecanica" className="hover:text-primary transition-colors">Peças Usadas</Link></li>
          <li><a href="#" className="hover:text-primary transition-colors">Valorização de Sucata</a></li>
        </ul>
      </div>

      {/* Categories */}
      <div>
        <h4 className="font-heading text-base mb-4 text-primary">Categorias</h4>
        <ul className="space-y-2 font-body text-sm text-primary-foreground/70">
          <li><Link to="/categoria/mecanica" className="hover:text-primary transition-colors">Mecânica</Link></li>
          <li><Link to="/categoria/lataria-e-carroceria" className="hover:text-primary transition-colors">Lataria e Carroceria</Link></li>
          <li><Link to="/categoria/iluminacao" className="hover:text-primary transition-colors">Iluminação</Link></li>
          <li><Link to="/categoria/modulo" className="hover:text-primary transition-colors">Módulo</Link></li>
          <li><Link to="/categoria/moto" className="hover:text-primary transition-colors">Moto</Link></li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="font-heading text-base mb-4 text-primary">Contato</h4>
        <ul className="space-y-3 font-body text-sm text-primary-foreground/70">
          <li className="flex items-start gap-2">
            <Phone size={14} className="mt-0.5 text-primary shrink-0" />
            <span>(11) 4004-2532</span>
          </li>
          <li className="flex items-start gap-2">
            <Mail size={14} className="mt-0.5 text-primary shrink-0" />
            <span>contato@renovaecopecas.com.br</span>
          </li>
          <li className="flex items-start gap-2">
            <MapPin size={14} className="mt-0.5 text-primary shrink-0" />
            <span>São Paulo, SP - Brasil</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock size={14} className="mt-0.5 text-primary shrink-0" />
            <span>Seg a Sex: 8h às 18h</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="border-t border-primary-foreground/10">
      <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="font-body text-xs text-primary-foreground/50">
          © 2025 Renova Ecopeças. Todos os direitos reservados. CNPJ: 00.000.000/0001-00
        </p>
        <p className="font-body text-xs text-primary-foreground/50">
          Uma empresa do grupo <strong className="text-primary-foreground/70">Porto Seguro</strong>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
