"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Droplets, Menu, LogIn, LogOut, UserPlus, LayoutDashboard, PlusCircle, X } from "lucide-react";
import { useState } from "react";
import { signOut } from "firebase/auth";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUser, useAuth } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const NAV_ITEMS = [
  { href: "/submit-reading/community", label: "New Reading", icon: PlusCircle },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useUser();
  const auth = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
    setIsMobileMenuOpen(false);
    router.push("/");
  };

  const getInitials = (email: string | null | undefined) => {
    return email ? email.substring(0, 2).toUpperCase() : 'U';
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex-1 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Droplets className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline">
              Aqua Pulse
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="h-5 w-5" />
            <span className="sr-only">Open Menu</span>
          </Button>
        </div>
      </div>

      {/* Custom Slide-out Menu */}
      <div
        className={cn(
          "fixed inset-0 z-[100] bg-black/60 transition-opacity",
          isMobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={cn(
            "absolute left-0 top-0 h-full w-3/4 max-w-[280px] bg-background shadow-xl transition-transform duration-300 ease-in-out",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside menu
        >
          <div className="p-4 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                <Droplets className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline">Aqua Pulse</span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-5 w-5" />
                <span className="sr-only">Close Menu</span>
              </Button>
            </div>
            
            {user && (
               <div className="mb-4 flex items-center gap-3 rounded-lg bg-muted p-3">
                 <Avatar className="h-10 w-10">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || 'User'} />
                    <AvatarFallback>{getInitials(user.email)}</AvatarFallback>
                 </Avatar>
                 <div className="truncate">
                    <p className="text-sm font-medium leading-none">{user.displayName || 'User'}</p>
                    <p className="text-xs leading-none text-muted-foreground truncate">
                      {user.email}
                    </p>
                 </div>
               </div>
            )}

            <nav className="grid gap-2 text-lg font-medium">
              {NAV_ITEMS.map((item) => (
                 <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                    pathname === item.href && "bg-muted text-primary"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto">
              {user ? (
                  <Button onClick={handleLogout} className="w-full">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </Button>
              ) : (
                <div className="grid gap-2">
                   <Button asChild className="w-full">
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                        <LogIn className="mr-2 h-4 w-4" /> Login
                      </Link>
                   </Button>
                   <Button asChild variant="secondary" className="w-full">
                     <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                       <UserPlus className="mr-2 h-4 w-4" /> Register
                     </Link>
                   </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
