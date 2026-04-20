import {
  FileText,
  LayoutDashboard,
  Package,
  Receipt,
  Settings,
  Shield,
  Tag,
  Users,
} from "lucide-react";

export type AdminNavItem = {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
};

export const adminNavItems: AdminNavItem[] = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
    description: "Overview and quick stats",
  },
  {
    title: "Products",
    href: "/admin/products",
    icon: Package,
    description: "Manage catalog products",
  },
  {
    title: "Brands",
    href: "/admin/brands",
    icon: Tag,
    description: "Create and manage brands",
  },
  {
    title: "Orders",
    href: "/admin/orders",
    icon: Receipt,
    description: "Track and update orders",
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
    description: "Manage customer/admin accounts",
  },
  {
    title: "Pages",
    href: "/admin/pages",
    icon: FileText,
    description: "Static page content",
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
    description: "Store settings JSON",
  },
  {
    title: "Audit Logs",
    href: "/admin/audit-logs",
    icon: Shield,
    description: "Admin activity history",
  },
];
