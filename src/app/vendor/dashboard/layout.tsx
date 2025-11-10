'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import {
  LayoutDashboard,
  Briefcase,
  Calendar,
  Wallet,
  Settings,
  HelpCircle,
  Bell,
  LogOut,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/icons/logo';
import PageTransition from '@/components/animations/page-transition';

const VENDOR_NAV_LINKS = [
  { href: '/vendor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/vendor/dashboard/services', label: 'Services', icon: Briefcase },
  { href: '/vendor/dashboard/bookings', label: 'Bookings', icon: Calendar },
  { href: '/vendor/dashboard/payouts', label: 'Payouts', icon: Wallet },
  { href: '/vendor/dashboard/settings', label: 'Settings', icon: Settings },
];

export default function VendorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/vendor/auth/login');
  };

  return (
    <SidebarProvider>
      <Sidebar side="left" collapsible="icon" variant="sidebar">
        <SidebarHeader className="h-14 items-center justify-between px-3 data-[collapsible=icon]:justify-center">
          <Link href="/vendor/dashboard" className="flex items-center gap-2">
            <Logo className="size-6 text-primary" />
            <span className="text-lg font-bold group-data-[collapsible=icon]:hidden">
              EventDeck
            </span>
          </Link>
          <SidebarTrigger className="hidden md:flex" />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu className="w-full p-2">
            {VENDOR_NAV_LINKS.map((link) => (
              <SidebarMenuItem key={link.href}>
                <Link href={link.href}>
                  <SidebarMenuButton
                    asChild
                    tooltip={{
                      children: link.label,
                      className: 'bg-primary text-primary-foreground',
                    }}
                  >
                    <div>
                      <link.icon />
                      <span>{link.label}</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
               <Link href="/vendor/dashboard/support">
                  <SidebarMenuButton asChild tooltip={{ children: 'Support' }}>
                    <div>
                      <HelpCircle />
                      <span>Support</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={handleLogout}
                tooltip={{ children: 'Logout' }}
              >
                <LogOut />
                <span>Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-40 flex h-14 w-full items-center justify-between gap-4 border-b bg-background/95 px-4 shadow-sm backdrop-blur-sm md:justify-end">
          <SidebarTrigger className="md:hidden" />
          <div className="flex items-center gap-2 sm:gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src={user?.photoURL || ''} alt="Vendor" />
              <AvatarFallback>
                {user?.email?.charAt(0).toUpperCase() || 'V'}
              </AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <PageTransition>{children}</PageTransition>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
