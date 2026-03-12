import { Wrench, Car, Cpu, Lightbulb, ToggleLeft, Radio, Circle, Truck, Star, Bike, Tag, ShieldCheck, FileCheck, Lock, MapPin, type LucideProps } from "lucide-react";

const iconMap: Record<string, React.FC<LucideProps>> = {
  Wrench, Car, Cpu, Lightbulb, ToggleLeft, Radio, Circle, Truck, Star, Bike, Tag, ShieldCheck, FileCheck, Lock, MapPin,
};

interface Props extends LucideProps {
  name: string;
}

const CategoryIcon = ({ name, ...props }: Props) => {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon {...props} />;
};

export default CategoryIcon;
