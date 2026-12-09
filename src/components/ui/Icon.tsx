import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ClipboardCheck,
  Compass,
  Cpu,
  Factory,
  FileLock,
  Layers,
  LockKeyhole,
  ReceiptText,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * Icon registry — CMS stores icon names as strings, resolved here so content
 * editors cannot import arbitrary components.
 */
const registry: Record<string, LucideIcon> = {
  Factory,
  Compass,
  Layers,
  Wrench,
  Boxes,
  ShieldCheck,
  TrendingUp,
  ClipboardCheck,
  ShieldAlert,
  FileLock,
  LockKeyhole,
  Scale,
  ReceiptText,
  Cpu,
  ArrowRight,
  ArrowUpRight,
};

export function DynamicIcon({
  name,
  className,
  strokeWidth = 1.6,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = registry[name] ?? Layers;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
