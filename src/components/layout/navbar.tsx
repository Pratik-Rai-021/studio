'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu, LogOut, Settings } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { useUser, useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/icons/logo';
import { ThemeToggle } from './theme-toggle';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/categories', label: 'Categories' },
  { href: '/vendor/dashboard', label: 'Vendors' },
  { href: '/volunteer/signup', label: 'Volunteers' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/settings', label: 'Settings'},
];

// Helper function to get user initials
const getInitials = (email: string | null | undefined) => {
  return email ? email.charAt(0).toUpperCase() : 'U';
};

// UserMenu sub-component
const UserMenu = () => {
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user?.photoURL || ''} alt={user?.displayName || 'User'} />
            <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user?.displayName || 'Welcome'}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user?.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
           <Link href="/settings">
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};


export default function Navbar() {
  const isMobile = useIsMobile();
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline sm:inline-block">BookWise</span>
          </Link>
        </div>
        
        {isClient && (isMobile ? (
          <div className="flex flex-1 items-center justify-end space-x-2">
             {user && <UserMenu />}
             <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader className="p-4">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Main navigation menu for BookWise Events.</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-4 mt-8 px-4">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-2 py-1 text-lg transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  ))}
                   {!user && (
                    <>
                      <Link href="/auth/login" className="block px-2 py-1 text-lg transition-colors hover:text-primary">Log In</Link>
                      <Link href="/auth/signup" className="block px-2 py-1 text-lg transition-colors hover:text-primary">Sign Up</Link>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <>
            <nav 
              className="hidden md:flex items-center gap-2 text-sm relative"
              onMouseLeave={() => setHoveredLink(null)}
            >
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-3 py-2 transition-colors text-foreground/80 hover:text-foreground"
                  onMouseEnter={() => setHoveredLink(link.href)}
                >
                  {hoveredLink === link.href && (
                    <motion.div
                      layoutId="navbar-highlight"
                      className="absolute inset-0 bg-secondary rounded-md"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                   <span className="relative">{link.label}</span>
                </Link>
              ))}
            </nav>
            <div className="flex flex-1 items-center justify-end gap-2">
              <ThemeToggle />
              {isUserLoading ? null : user ? (
                <UserMenu />
              ) : (
                <>
                  <Button variant="ghost" asChild>
                    <Link href="/auth/login">Log In</Link>
                  </Button>
                  <Button asChild style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                    <Link href="/auth/signup">Sign Up</Link>
                  </Button>
                </>
              )}
            </div>
          </>
        ))}
      </div>
    </header>
  );
}
