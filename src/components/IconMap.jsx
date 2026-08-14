import { Gavel, HeartHandshake, Megaphone, Shirt, ShieldCheck } from "lucide-react";

export const ICONS = {
  Gavel,
  HeartHandshake,
  Megaphone,
  Shirt,
  ShieldCheck,
};

export function CategoryIcon({ name, ...props }) {
  const Cmp = ICONS[name] ?? Gavel;
  return <Cmp {...props} />;
}
