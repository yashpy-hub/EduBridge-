"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookHeart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/impact", label: "Impact" },
  { href: "/#get-involved", label: "Get Involved" },
  { href: "/#contact", label: "Contact" },
  { href: "/image-tool", label: "AI Tool" },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        onClick={() => setIsMobileMenuOpen(false)}
        className={cn(
          "font-medium text-foreground/70 transition-colors hover:text-foreground",
          isActive && "text-primary font-semibold"
        )}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <BookHeart className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">EduBridge Connect</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button className="hidden sm:inline-flex bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
            <Link href="/donate">Donate</Link>
          </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="p-4">
                     <div className="flex justify-between items-center mb-6">
                        <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                            <BookHeart className="h-6 w-6 text-primary" />
                            <span className="font-bold font-headline text-lg">EduBridge Connect</span>
                        </Link>
                        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                            <X />
                            <span className="sr-only">Close Menu</span>
                        </Button>
                     </div>
                    <nav className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <NavLink key={link.href} {...link} />
                        ))}
                    </nav>
                    <Button className="w-full mt-6 bg-accent hover:bg-accent/90 text-accent-foreground font-bold" asChild>
                        <Link href="/donate">Donate</Link>
                    </Button>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

    