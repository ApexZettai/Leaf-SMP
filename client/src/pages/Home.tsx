import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useServerStatus, useUpdates } from "@/hooks/use-updates";
import { Copy, Users, Wifi, ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  const { data: status, isLoading: isStatusLoading } = useServerStatus();
  const { data: updates, isLoading: isUpdatesLoading } = useUpdates();
  const { toast } = useToast();

  const handleCopyIP = () => {
    navigator.clipboard.writeText("play.leafsmp.space");
    toast({
      title: "IP Copied!",
      description: "See you on the server!",
      className: "bg-primary text-black font-bold border-none",
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-semibold tracking-wider mb-6 backdrop-blur-sm">
              SEASON 1 OUT NOW
            </span>
            <h1 className="text-6xl md:text-8xl font-black font-display tracking-tighter text-white mb-6 drop-shadow-2xl">
              LEAF <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300 neon-text">SMP</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Experience Minecraft like never before. Custom enchants, economy, and a vibrant community waiting for you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg font-bold bg-primary text-black hover:bg-primary/90 hover:scale-105 transition-all shadow-[0_0_20px_rgba(74,222,128,0.4)]"
                onClick={handleCopyIP}
              >
                <Copy className="w-5 h-5 mr-2" />
                JOIN NOW
              </Button>
              <Link href="/store">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="h-14 px-8 text-lg font-bold border-white/20 text-white hover:bg-white/10 hover:border-white/40"
                >
                  VISIT STORE
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Server Status Pill */}
            <div className="inline-flex items-center gap-6 p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${status?.online ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-red-500'}`} />
                <span className="font-mono text-sm text-zinc-300 uppercase tracking-widest">
                  {isStatusLoading ? "Checking..." : (status?.online ? "Online" : "Offline")}
                </span>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex items-center gap-3 text-zinc-300">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-mono text-lg font-bold text-white">
                  {isStatusLoading ? "..." : status?.players?.online || 0}
                </span>
                <span className="text-xs text-zinc-500 uppercase tracking-widest">Players Online</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Updates Section (Server Intel) */}
      <section id="updates" className="py-20 bg-black/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl font-bold font-display text-white mb-2">SERVER INTEL</h2>
              <p className="text-zinc-500">Latest news and updates from the network.</p>
            </div>
            <div className="hidden md:block w-1/3 h-px bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isUpdatesLoading ? (
              [1, 2, 3].map((i) => (
                <div key={i} className="h-64 rounded-2xl bg-white/5 animate-pulse" />
              ))
            ) : updates && updates.length > 0 ? (
              updates.map((update) => (
                <motion.div 
                  key={update.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group relative bg-zinc-900/50 border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Wifi className="w-24 h-24 text-primary" />
                  </div>
                  <div className="relative z-10">
                    <span className="text-xs font-mono text-primary mb-3 block">
                      {new Date(update.createdAt).toLocaleDateString()}
                    </span>
                    <h3 className="text-2xl font-bold font-display text-white mb-4 group-hover:text-primary transition-colors">
                      {update.title}
                    </h3>
                    <p className="text-zinc-400 leading-relaxed whitespace-pre-wrap">
                      {update.content}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-20 text-center border border-dashed border-white/10 rounded-2xl">
                <p className="text-zinc-500">No intelligence reports available yet.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
