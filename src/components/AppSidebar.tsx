
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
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
  SidebarTrigger,
  useSidebar,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { 
  ChartBar, 
  User, 
  ArrowDown,
  DollarSign,
  MessageCircle,
  Tag,
  Settings,
  ShoppingBag,
  ChevronRight,
  Megaphone,
  CreditCard,
  LogOut,
  GraduationCap,
  Users,
  Share2,
  Tv
} from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const currentPath = location.pathname;
  const [openGroups, setOpenGroups] = useState<string[]>(["Marketing"]);
  const { t } = useLanguage();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const menuItems = [
    { title: t('nav.overview'), url: "/overview", icon: ChartBar },
    { title: t('nav.products'), url: "/products", icon: ShoppingBag },
    { title: t('nav.sales'), url: "/sales", icon: DollarSign },
    { title: t('nav.expenses'), url: "/expenses", icon: ArrowDown },
    { title: "Capital", url: "/capital", icon: CreditCard, comingSoon: true },
    { 
      title: t('nav.marketing'), 
      url: "/marketing", 
      icon: Tag,
      subItems: [
        { title: t('nav.campaigns'), url: "/campaigns", icon: Megaphone },
        { title: "Adverts", url: "/adverts", icon: Tv },
      ]
    },
    { title: "Affiliate", url: "/affiliate", icon: Share2 },
    { title: "Academy", url: "/academy", icon: GraduationCap },
    { title: t('nav.reports'), url: "/reports", icon: ChartBar },
    { title: t('nav.contacts'), url: "/contacts", icon: Users },
    { title: t('nav.feedback'), url: "/feedback", icon: MessageCircle },
  ];

  const isActive = (path: string) => {
    if (path === "/overview") return currentPath === "/overview";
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
          <div className="w-8 h-8 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">SL</span>
          </div>
          {state !== "collapsed" && (
            <div>
              <span className="font-bold text-lg text-green-700">{t('brand.name')}</span>
              <p className="text-xs text-muted-foreground">{t('brand.tagline')}</p>
            </div>
          )}
        </div>
      </div>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t('nav.navigation')}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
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
                      {item.comingSoon ? (
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground cursor-not-allowed">
                          <item.icon className="w-4 h-4" />
                          {state !== "collapsed" && (
                            <>
                              <span>{item.title}</span>
                              <span className="text-xs ml-auto">(Coming Soon)</span>
                            </>
                          )}
                        </div>
                      ) : (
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
                      )}
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <NavLink
                to="/settings"
                className={({ isActive: navIsActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    navIsActive || isActive("/settings")
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent hover:text-accent-foreground"
                  }`
                }
              >
                <Settings className="w-4 h-4" />
                {state !== "collapsed" && <span>{t('nav.settings')}</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-lg transition-colors hover:bg-red-50 hover:text-red-600 text-red-600"
            >
              <LogOut className="w-4 h-4" />
              {state !== "collapsed" && <span>{t('header.logout')}</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
