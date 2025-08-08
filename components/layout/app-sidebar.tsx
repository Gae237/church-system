"use client"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Church,
  LayoutDashboard,
  Users,
  Heart,
  Calendar,
  Megaphone,
  Settings,
  LogOut,
  ChevronDown,
  UserCheck,
  DollarSign,
  Target,
  BookOpen,
  UserCog,
  Shield,
  Crown,
} from "lucide-react"
import { signOut } from "@/lib/auth"
import type { AuthUser } from "@/lib/auth"

interface AppSidebarProps {
  user: AuthUser
}

export function AppSidebar({ user }: AppSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const { setOpen } = useSidebar()

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push("/auth")
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + "/")

  // Navigation items based on user role
  const getNavigationItems = () => {
    const baseItems = [
      {
        title: "Dashboard",
        icon: LayoutDashboard,
        href: "/dashboard",
      },
    ]

    const memberItems = [
      {
        title: "My Profile",
        icon: UserCheck,
        href: "/dashboard/profile",
      },
      {
        title: "My Donations",
        icon: Heart,
        href: "/dashboard/donations",
      },
      {
        title: "Events",
        icon: Calendar,
        href: "/dashboard/events",
      },
      {
        title: "Campaigns",
        icon: Target,
        href: "/dashboard/campaigns",
      },
    ]

    const priestItems = [
      {
        title: "Members",
        icon: Users,
        href: "/dashboard/members",
        subItems: [
          { title: "All Members", href: "/dashboard/members" },
          { title: "Add Member", href: "/dashboard/members/add" },
        ],
      },
      {
        title: "Sacraments",
        icon: BookOpen,
        href: "/dashboard/sacraments",
        subItems: [
          { title: "All Records", href: "/dashboard/sacraments" },
          { title: "Add Record", href: "/dashboard/sacraments/add" },
          { title: "Certificates", href: "/dashboard/sacraments/certificates" },
        ],
      },
      {
        title: "Events",
        icon: Calendar,
        href: "/dashboard/events",
        subItems: [
          { title: "All Events", href: "/dashboard/events" },
          { title: "Create Event", href: "/dashboard/events/create" },
        ],
      },
      {
        title: "Announcements",
        icon: Megaphone,
        href: "/dashboard/announcements",
        subItems: [
          { title: "All Announcements", href: "/dashboard/announcements" },
          { title: "Create Announcement", href: "/dashboard/announcements/create" },
        ],
      },
    ]

    const adminItems = [
      {
        title: "Members",
        icon: Users,
        href: "/dashboard/members",
        subItems: [
          { title: "All Members", href: "/dashboard/members" },
          { title: "Add Member", href: "/dashboard/members/add" },
          { title: "Import/Export", href: "/dashboard/members/import-export" },
        ],
      },
      {
        title: "Donations",
        icon: DollarSign,
        href: "/dashboard/donations",
        subItems: [
          { title: "All Donations", href: "/dashboard/donations" },
          { title: "Reports", href: "/dashboard/donations/reports" },
        ],
      },
      {
        title: "Campaigns",
        icon: Target,
        href: "/dashboard/campaigns",
        subItems: [
          { title: "All Campaigns", href: "/dashboard/campaigns" },
          { title: "Create Campaign", href: "/dashboard/campaigns/create" },
        ],
      },
      {
        title: "Sacraments",
        icon: BookOpen,
        href: "/dashboard/sacraments",
        subItems: [
          { title: "All Records", href: "/dashboard/sacraments" },
          { title: "Add Record", href: "/dashboard/sacraments/add" },
          { title: "Certificates", href: "/dashboard/sacraments/certificates" },
        ],
      },
      {
        title: "Events",
        icon: Calendar,
        href: "/dashboard/events",
        subItems: [
          { title: "All Events", href: "/dashboard/events" },
          { title: "Create Event", href: "/dashboard/events/create" },
        ],
      },
      {
        title: "Announcements",
        icon: Megaphone,
        href: "/dashboard/announcements",
        subItems: [
          { title: "All Announcements", href: "/dashboard/announcements" },
          { title: "Create Announcement", href: "/dashboard/announcements/create" },
        ],
      },
      {
        title: "Settings",
        icon: Settings,
        href: "/dashboard/settings",
        subItems: [
          { title: "General", href: "/dashboard/settings" },
          { title: "Users & Roles", href: "/dashboard/settings/users" },
          { title: "Payment Methods", href: "/dashboard/settings/payments" },
        ],
      },
    ]

    if (user.profile?.role === "admin") {
      return [...baseItems, ...adminItems]
    } else if (user.profile?.role === "priest") {
      return [...baseItems, ...priestItems]
    } else {
      return [...baseItems, ...memberItems]
    }
  }

  const navigationItems = getNavigationItems()

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Shield className="w-4 h-4 text-red-500" />
      case "priest":
        return <Crown className="w-4 h-4 text-purple-500" />
      default:
        return <UserCheck className="w-4 h-4 text-blue-500" />
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "admin":
        return "Administrator"
      case "priest":
        return "Priest"
      default:
        return "Parishioner"
    }
  }

  return (
    <Sidebar className="border-r border-gray-200">
      <SidebarHeader className="border-b border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-amber-600 rounded-lg flex items-center justify-center">
            <Church className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-gray-900 truncate">St. Mary CMS</h2>
            <p className="text-sm text-gray-500 truncate">Parish Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  {item.subItems ? (
                    <Collapsible defaultOpen={isActive(item.href)}>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton className="w-full justify-between" isActive={isActive(item.href)}>
                          <div className="flex items-center gap-2">
                            <item.icon className="w-4 h-4" />
                            <span>{item.title}</span>
                          </div>
                          <ChevronDown className="w-4 h-4 transition-transform group-data-[state=open]:rotate-180" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.subItems.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.href}>
                              <SidebarMenuSubButton asChild isActive={pathname === subItem.href}>
                                <Link href={subItem.href} onClick={() => setOpen(false)}>
                                  {subItem.title}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton asChild isActive={isActive(item.href)}>
                      <Link href={item.href} onClick={() => setOpen(false)}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-gray-200 p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="w-full justify-start">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={user.profile?.avatar_url || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-amber-600 text-white">
                      {user.profile?.full_name?.charAt(0) || user.email.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-sm font-medium truncate">{user.profile?.full_name || user.email}</p>
                    <div className="flex items-center gap-1">
                      {getRoleIcon(user.profile?.role || "parishioner")}
                      <p className="text-xs text-gray-500">{getRoleLabel(user.profile?.role || "parishioner")}</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">
                    <UserCog className="w-4 h-4 mr-2" />
                    Profile Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
