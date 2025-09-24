'use client';

import * as React from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Upload,
  Search,
  ListChecks,
  Shield,
  Eye,
  LogOut,
} from 'lucide-react';
import {useAuth} from '@/hooks/use-auth';
import {UserNav} from './user-nav';
import {Button} from './ui/button';

const navItems = [
  {href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard'},
  {href: '/upload', icon: Upload, label: 'Upload'},
  {href: '/search', icon: Search, label: 'Search'},
  {href: '/tasks', icon: ListChecks, label: 'My Tasks'},
  {href: '/admin', icon: Shield, label: 'Admin Panel', adminOnly: true},
];

export function AppLayout({children}: {children: React.ReactNode}) {
  const pathname = usePathname();
  const {user, logout} = useAuth();

  const filteredNavItems = navItems.filter(item => !item.adminOnly || user?.role === 'Admin');

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            {/* <Eye className="size-8 text-primary" /> */}
            <img src="/logo.png" alt="" className='h-8 w-10' />
            <div className="flex flex-col">
              <h2 className="text-xl font-semibold tracking-tight text-sidebar-foreground transition-colors hover:text-primary">
                K-Insight
              </h2>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {filteredNavItems.map(item => (
              <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost" className="w-full justify-start gap-2" onClick={logout}>
            <LogOut className="size-4" />
            <span>Log Out</span>
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="ml-auto">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
