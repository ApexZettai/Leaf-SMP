import { Link, useLocation } from "wouter";
import { Menu, X, Rocket, ShoppingCart, Home } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/", icon: Home },
    { label: "Store", href: "/store", icon: ShoppingCart },
    { label: "Updates", href: "/#updates", icon: Rocket },
  ];

  const handleScrollToUpdates = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location === "/") {
      e.preventDefault();
      const element = document.getElementById("updates");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-lg">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50 group-hover:bg-primary/30 transition-colors">
            <span className="text-primary font-bold font-display text-xl">L</span>
            <div className="absolute inset-0 bg-primary/20 blur-md rounded-lg group-hover:bg-primary/40 transition-all opacity-50"></div>
          </div>
          <span className="font-display font-bold text-xl tracking-wider text-white group-hover:text-primary transition-colors">
            LEAF SMP
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link 
              key={item.href} 
              href={item.href} 
              onClick={item.label === "Updates" ? handleScrollToUpdates : undefined}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary relative py-1",
                location === item.href ? "text-primary" : "text-zinc-400"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
              {location === item.href && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              )}
            </Link>
          ))}
          
          <Button 
            variant="outline" 
            className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary neon-border ml-4 font-display font-semibold"
            onClick={() => window.open('https://discord.gg/e4n97w5Fk6', '_blank')}
          >
            DISCORD
          </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-zinc-950 border-l border-white/10 p-0">
              <div className="flex flex-col h-full bg-zinc-950/95 backdrop-blur-xl p-6 gap-6">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center border border-primary/50">
                    <span className="text-primary font-bold font-display">L</span>
                  </div>
                  <span className="font-display font-bold text-xl text-white">LEAF SMP</span>
                </div>
                
                <div className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link 
                      key={item.href} 
                      href={item.href} 
                      onClick={(e) => {
                        setIsOpen(false);
                        if (item.label === "Updates") handleScrollToUpdates(e as any);
                      }}
                      className={cn(
                        "flex items-center gap-4 text-lg font-medium p-3 rounded-lg transition-colors border border-transparent",
                        location === item.href 
                          ? "bg-primary/10 text-primary border-primary/20" 
                          : "text-zinc-400 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
