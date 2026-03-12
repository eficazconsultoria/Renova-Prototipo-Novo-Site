import { Wrench, Car, Cpu, Lightbulb, ToggleLeft, Radio, Circle, Truck, Star, Bike, Tag } from "lucide-react";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "mecanica", name: "Mecânica", slug: "mecanica", icon: "Wrench", count: 156 },
  { id: "lataria", name: "Lataria e Carroceria", slug: "lataria-e-carroceria", icon: "Car", count: 203 },
  { id: "modulo", name: "Módulo", slug: "modulo", icon: "Cpu", count: 89 },
  { id: "iluminacao", name: "Iluminação", slug: "iluminacao", icon: "Lightbulb", count: 124 },
  { id: "eletrico", name: "Botão e Componente Elétrico", slug: "botao-e-componente-eletrico", icon: "ToggleLeft", count: 67 },
  { id: "radio", name: "Rádio e Multimídia", slug: "radio-e-multimidia", icon: "Radio", count: 45 },
  { id: "roda", name: "Roda e Pneu", slug: "roda-e-pneu", icon: "Circle", count: 78 },
  { id: "van", name: "Van", slug: "van", icon: "Truck", count: 34 },
  { id: "acessorios", name: "Acessórios", slug: "acessorios", icon: "Star", count: 92 },
  { id: "moto", name: "Moto", slug: "moto", icon: "Bike", count: 56 },
  { id: "promocao", name: "Promoção", slug: "promocao", icon: "Tag", count: 41 },
];

export const manufacturers = [
  { id: "volkswagen", name: "Volkswagen", slug: "volkswagen" },
  { id: "fiat", name: "Fiat", slug: "fiat" },
  { id: "chevrolet", name: "Chevrolet", slug: "chevrolet" },
  { id: "ford", name: "Ford", slug: "ford" },
  { id: "hyundai", name: "Hyundai", slug: "hyundai" },
  { id: "toyota", name: "Toyota", slug: "toyota" },
  { id: "honda", name: "Honda", slug: "honda" },
  { id: "renault", name: "Renault", slug: "renault" },
  { id: "nissan", name: "Nissan", slug: "nissan" },
  { id: "jeep", name: "Jeep", slug: "jeep" },
  { id: "peugeot", name: "Peugeot", slug: "peugeot" },
  { id: "yamaha", name: "Yamaha", slug: "yamaha" },
];

export const banners = [
  {
    id: 1,
    title: "Peças Usadas com Garantia",
    subtitle: "Até 40% de desconto com rastreabilidade total",
    cta: "Ver ofertas",
    bg: "green",
  },
  {
    id: 2,
    title: "Sustentabilidade é o nosso motor",
    subtitle: "Peças recicladas com 100% de garantia e procedência",
    cta: "Saiba mais",
    bg: "dark",
  },
  {
    id: 3,
    title: "Semana do Motor",
    subtitle: "Motores e câmbios com até 35% OFF",
    cta: "Aproveitar",
    bg: "coral",
  },
];

export const benefits = [
  { icon: "ShieldCheck", title: "Peças Certificadas", desc: "Qualidade garantida" },
  { icon: "FileCheck", title: "Garantia e Rastreabilidade", desc: "Procedência comprovada" },
  { icon: "Lock", title: "Site Seguro", desc: "Compra protegida" },
  { icon: "Truck", title: "Entrega em Todo Brasil", desc: "Frete competitivo" },
  { icon: "MapPin", title: "Retirada em Loja", desc: "Rápido e prático" },
];
