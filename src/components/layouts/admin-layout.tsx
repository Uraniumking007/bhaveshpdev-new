"use client";

import { useMemo } from "react";
import type { ComponentType, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  IconCertificate,
  IconFolder,
  IconHome,
  IconLock,
  IconLogout,
  IconProps,
  IconSettings,
  IconTimeline,
} from "@tabler/icons-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { signOut } from "next-auth/react";

type NavigationItem = {
  name: string;
  href: string;
  icon: ComponentType<IconProps>;
};

const navigation: NavigationItem[] = [
  { name: "Dashboard", href: "/admin", icon: IconHome },
  { name: "Projects", href: "/admin/projects", icon: IconFolder },
  { name: "Timeline", href: "/admin/timeline", icon: IconTimeline },
  {
    name: "Certifications",
    href: "/admin/certifications",
    icon: IconCertificate,
  },
  { name: "Confirmations", href: "/admin/backdoors", icon: IconLock },
  { name: "Settings", href: "/admin/settings", icon: IconSettings },
];

function NavigationLinks({ activeHref }: { activeHref: string }) {
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {navigation.map((item) => {
        const isActive =
          item.href === "/admin"
            ? activeHref === "/admin"
            : activeHref === item.href || activeHref.startsWith(`${item.href}/`);
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton asChild isActive={isActive} tooltip={item.name}>
              <Link
                href={item.href}
                className="flex items-center gap-2"
                onClick={() => setOpenMobile(false)}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

export function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const activeHref = useMemo(() => {
    return (
      navigation.find((item) =>
        item.href === "/admin"
          ? pathname === "/admin"
          : pathname === item.href || pathname.startsWith(`${item.href}/`),
      )?.href ?? navigation[0].href
    );
  }, [pathname]);

  return (
    <SidebarProvider>
      <div className="admin-shell flex min-h-screen w-full">
        <Sidebar collapsible="icon" className="border-r border-sidebar-border">
          <SidebarHeader>
            <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent px-2 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                BP
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold">Bhavesh Patil</p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
            </div>
            <SidebarInput placeholder="Search navigation…" />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Manage</SidebarGroupLabel>
              <SidebarGroupContent>
                <NavigationLinks activeHref={activeHref} />
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarSeparator />
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => signOut()} tooltip="Sign out">
                  <IconLogout className="h-4 w-4" />
                  <span>Sign out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>
        <SidebarInset className="bg-background text-foreground">
          <header className="sticky top-0 z-20 flex h-12 items-center border-b border-border bg-background px-4 lg:px-6">
            <div className="flex flex-1 items-center gap-3">
              <SidebarTrigger />
              <h1 className="text-base font-semibold">Admin</h1>
            </div>
            <Button variant="outline" size="sm" onClick={() => signOut()}>
              Log out
            </Button>
          </header>
          <div className="flex-1 px-4 py-5 lg:px-6">
            <div className="rounded-lg border border-border bg-card p-4 lg:p-6">{children}</div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
