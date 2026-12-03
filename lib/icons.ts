import {
  Award, BedDouble, Boxes, Briefcase, Building2, CheckCircle2, ClipboardList,
  Factory, FileText, Headset, Hotel, KeyRound, Layers, Package, Printer, School,
  Search, ShoppingBag, SlidersHorizontal, SprayCan, Store, Warehouse, Wrench,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  printer: Printer, spray: SprayCan, bed: BedDouble, wrench: Wrench, boxes: Boxes,
  building: Building2, hotel: Hotel, store: Store, school: School, bag: ShoppingBag,
  warehouse: Warehouse, factory: Factory, key: KeyRound,
  award: Award, layers: Layers, briefcase: Briefcase, package: Package,
  sliders: SlidersHorizontal, headset: Headset,
  search: Search, clipboard: ClipboardList, file: FileText, check: CheckCircle2,
};
