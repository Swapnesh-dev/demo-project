import {
  Sidebar,
  SidebarContent,
  //   SidebarFooter,
  SidebarGroup,
  //   SidebarHeader,
} from "@/components/ui/sidebar";
import { Home, Settings, BarChart3, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import RoutesConfig from "@/Routes/Routes.Config";

const navItems = [
  {
    label: "Dashboard",
    icon: Home,
    href: RoutesConfig.dashboard,
    disabled: false,
  },
  {
    label: "Analytics",
    icon: BarChart3,
    href: RoutesConfig.analytics,
    disabled: true,
  },
  { label: "Users", icon: Users, href: RoutesConfig.users, disabled: true },
  {
    label: "Settings",
    icon: Settings,
    href: RoutesConfig.settings,
    disabled: true,
  },
];

export function AppSidebar() {
  return (
    <Sidebar className="bg-gray-100 text-gray-800 border-r border-gray-300 dark:bg-gray-900 dark:text-gray-100 dark:border-gray-700">
      <SidebarContent>
        <SidebarGroup>
          <ul className="space-y-2 px-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  disabled={item.disabled}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg p-2 text-sm font-medium transition-colors",
                    item.disabled
                      ? "cursor-not-allowed text-gray-400 dark:text-gray-500"
                      : "hover:bg-gray-200 hover:text-gray-900 dark:hover:bg-gray-700 dark:hover:text-white"
                  )}
                  onClick={() => {
                    if (!item.disabled) window.location.href = item.href;
                  }}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5",
                      item.disabled
                        ? "text-gray-400 dark:text-gray-500"
                        : "text-gray-700 dark:text-gray-300"
                    )}
                  />
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
