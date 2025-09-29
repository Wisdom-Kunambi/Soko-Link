
import { NavLink, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  Users, 
  User,
  CreditCard,
  DollarSign,
  Building2,
  Smartphone,
  BarChart3,
  Headphones,
  Activity,
  Settings,
  Shield,
  ChevronRight
} from "lucide-react";
import { useState } from "react";

const adminMenuItems = [
  { title: "Overview", url: "/admin", icon: LayoutDashboard },
  { 
    title: "Merchants", 
    url: "/admin/merchants", 
    icon: Users,
    subItems: [
      { title: "Merchant Management", url: "/admin/merchants", icon: Users },
      { title: "Compliance", url: "/admin/compliance", icon: Shield },
    ]
  },
  { title: "Customers", url: "/admin/customers", icon: User },
  { title: "Payments", url: "/admin/payments", icon: CreditCard },
  { title: "Capital", url: "/admin/capital", icon: DollarSign },
  { 
    title: "Partners", 
    url: "/admin/partners", 
    icon: Building2,
    subItems: [
      { title: "Banking", url: "/admin/partners/banking", icon: Building2 },
      { title: "Telco", url: "/admin/partners/telco", icon: Smartphone },
    ]
  },
  { title: "Reports", url: "/admin/reports", icon: BarChart3 },
  { title: "Support Center", url: "/admin/support", icon: Headphones },
  { title: "Platform Health", url: "/admin/health", icon: Activity },
  { title: "User Management", url: "/admin/users", icon: Users },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const [openGroups, setOpenGroups] = useState<string[]>(["Merchants", "Partners"]);

  const isActive = (path: string) => {
    if (path === "/admin") return currentPath === "/admin";
    return currentPath.startsWith(path);
  };

  const toggleGroup = (groupTitle: string) => {
    setOpenGroups(prev => 
      prev.includes(groupTitle) 
        ? prev.filter(g => g !== groupTitle)
        : [...prev, groupTitle]
    );
  };

  const isGroupActive = (item: any) => {
    if (isActive(item.url)) return true;
    if (item.subItems) {
      return item.subItems.some((subItem: any) => isActive(subItem.url));
    }
    return false;
  };

  return (
    <Sidebar className={state === "collapsed" ? "w-14" : "w-64"} collapsible="icon">
      <div className="p-4 border-b">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">SA</span>
          </div>
          {state !== "collapsed" && (
            <div>
              <span className="font-bold text-lg text-red-700">Super Admin</span>
              <p className="text-xs text-muted-foreground">Soko Link</p>
            </div>
          )}
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Administration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.subItems ? (
                    <>
                      <SidebarMenuButton
                        onClick={() => toggleGroup(item.title)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                          isGroupActive(item)
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-accent hover:text-accent-foreground"
                        }`}
                      >
                        <item.icon className="w-4 h-4" />
                        {state !== "collapsed" && (
                          <>
                            <span className="flex-1">{item.title}</span>
                            <ChevronRight 
                              className={`w-4 h-4 transition-transform ${
                                openGroups.includes(item.title) ? "rotate-90" : ""
                              }`} 
                            />
                          </>
                        )}
                      </SidebarMenuButton>
                      {openGroups.includes(item.title) && state !== "collapsed" && (
                        <SidebarMenuSub>
                          {item.subItems.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.title}>
                              <SidebarMenuSubButton asChild>
                                <NavLink
                                  to={subItem.url}
                                  className={({ isActive: navIsActive }) =>
                                    `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                                      navIsActive || isActive(subItem.url)
                                        ? "bg-primary text-primary-foreground"
                                        : "hover:bg-accent hover:text-accent-foreground"
                                    }`
                                  }
                                >
                                  <subItem.icon className="w-4 h-4" />
                                  <span>{subItem.title}</span>
                                </NavLink>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </>
                  ) : (
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={({ isActive: navIsActive }) =>
                          `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                            navIsActive || isActive(item.url)
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-accent hover:text-accent-foreground"
                          }`
                        }
                      >
                        <item.icon className="w-4 h-4" />
                        {state !== "collapsed" && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
