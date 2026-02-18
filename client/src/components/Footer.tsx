import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-8 mt-20 border-t border-white/5 bg-black/40 backdrop-blur-sm">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Leaf SMP. All rights reserved.
        </div>
        
        <div className="flex items-center gap-2 text-zinc-500 text-sm">
          <span>Not affiliated with Mojang AB.</span>
        </div>

        <div className="flex items-center gap-1 text-zinc-500 text-sm">
          <span>Crafted with</span>
          <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
          <span>for the community</span>
        </div>
      </div>
    </footer>
  );
}
