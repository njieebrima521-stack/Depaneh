import {
  Home,
  User,
  List,
  ShoppingCart,
  LayoutDashboard,
  Package,
  Wrench,
  ShoppingBag,
  Truck,
  Users,
  ShieldCheck,
  Settings,
  Bell,
  Car,
  Plus,
  ClipboardList,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";
export const workspaceNavigation: Record<
  string,
  { section: string; label: string; Icon: typeof Package }[]
> = {
  mechanic: [
    { section: "dashboard", label: "Home", Icon: LayoutDashboard },
    { section: "requests", label: "Part requests", Icon: Wrench },
    { section: "vehicles", label: "My vehicles", Icon: Car },
    { section: "listings", label: "My listings", Icon: Package },
    { section: "bookings", label: "Service requests", Icon: Wrench },
    { section: "community", label: "Community", Icon: MessageCircle },
    { section: "orders", label: "Orders & fulfilment", Icon: ShoppingBag },
    { section: "notifications", label: "Notifications", Icon: Bell },
    { section: "profile", label: "Profile & settings", Icon: Settings },
  ],
  dealer: [
    { section: "dashboard", label: "Home", Icon: LayoutDashboard },
    { section: "inventory", label: "Inventory", Icon: Package },
    { section: "add-part", label: "Add Part", Icon: Plus },
    { section: "requests", label: "Incoming requests", Icon: Wrench },
    { section: "offers", label: "Submitted offers", Icon: ClipboardList },
    { section: "orders", label: "Orders", Icon: ShoppingBag },
    { section: "fulfilment", label: "Pickup & delivery", Icon: Truck },
    { section: "store", label: "Store profile", Icon: ShieldCheck },
    { section: "community", label: "Community", Icon: MessageCircle },
    { section: "notifications", label: "Notifications", Icon: Bell },
    { section: "profile", label: "Account settings", Icon: Settings },
  ],
  delivery: [
    { section: "dashboard", label: "Home", Icon: LayoutDashboard },
    { section: "assigned", label: "Assigned deliveries", Icon: Truck },
    { section: "history", label: "Delivery history", Icon: CheckCircle2 },
    { section: "notifications", label: "Notifications", Icon: Bell },
    { section: "profile", label: "Account", Icon: Users },
    { section: "available", label: "Available Deliveries", Icon: Truck },
    { section: "active", label: "Active Deliveries", Icon: Truck },
    { section: "earnings", label: "Earnings", Icon: ShoppingBag },
    { section: "settings", label: "Delivery settings, service areas & vehicle", Icon: Settings },
  ],
  admin: [
    { section: "dashboard", label: "Home", Icon: LayoutDashboard },
    { section: "dealers", label: "Dealer verification", Icon: ShieldCheck },
    { section: "users", label: "User management", Icon: Users },
    { section: "moderation", label: "Product moderation", Icon: Package },
    { section: "inventory", label: "Inventory directory", Icon: ClipboardList },
    { section: "requests", label: "Part request directory", Icon: Wrench },
    { section: "orders", label: "Order management", Icon: ShoppingBag },
    { section: "deliveries", label: "Delivery oversight", Icon: Truck },
    { section: "activity", label: "Activity monitoring", Icon: LayoutDashboard },
    { section: "notifications", label: "Notifications", Icon: Bell },
    { section: "settings", label: "Platform settings", Icon: Settings },
  ],
};

export function mobileWorkspaceNavigation(role: string) {
  return role === "dealer"
    ? ([
        ["Home", "dashboard", Home],
        ["Inventory", "inventory", List],
        ["Add Part", "add-part", Plus],
        ["Orders", "orders", ShoppingCart],
        ["Account", "profile", User],
      ] as const)
    : role === "mechanic"
      ? ([
          ["Home", "dashboard", Home],
          ["Spare Parts", "requests", List],
          ["Sell Part", "sell-part", Plus],
          ["Services", "bookings", Wrench],
          ["Account", "profile", User],
        ] as const)
      : role === "delivery"
        ? ([
            ["Home", "dashboard", Home],
            ["Assigned Deliveries", "assigned", List],
            ["Delivery History", "history", Wrench],
            ["Notifications", "notifications", Bell],
            ["Account", "profile", User],
          ] as const)
        : ([
            ["Home", "dashboard", Home],
            ["Moderation", "moderation", List],
            ["Dealers", "dealers", Wrench],
            ["Notifications", "notifications", Bell],
            ["Account", "settings", User],
          ] as const);
}
