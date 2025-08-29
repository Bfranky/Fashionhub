import { Role } from "./roles";

export const dashboardPath = (role: Role) => `/dashboard/${role}`;

export const navLinks: Record<Role, { label: string; href: string }[]> = {
  buyer: [
    { label: "Dashboard", href: "/dashboard/buyer" },
    { label: "Designs", href: "/dashboard/buyer/designs" },
    { label: "Cart", href: "/dashboard/buyer/cart" },
    { label: "Orders", href: "/dashboard/buyer/orders" },
  ],
  designer: [
    { label: "Dashboard", href: "/dashboard/designer" },
    { label: "Uploads", href: "/dashboard/designer/uploads" },
    { label: "Requests", href: "/dashboard/designer/requests" },
    { label: "Orders", href: "/dashboard/designer/orders" },
  ],
  vendor: [
    { label: "Dashboard", href: "/dashboard/vendor" },
    { label: "Materials", href: "/dashboard/vendor/materials" },
    { label: "Orders", href: "/dashboard/vendor/orders" },
  ],
  logistics: [
    { label: "Dashboard", href: "/dashboard/logistics" },
    { label: "Deliveries", href: "/dashboard/logistics/deliveries" },
  ],
  admin: [
    { label: "Dashboard", href: "/dashboard/admin" },
    { label: "Users", href: "/dashboard/admin/users" },
    { label: "Reports", href: "/dashboard/admin/reports" },
    { label: "Settings", href: "/dashboard/admin/settings" },
  ],
};
