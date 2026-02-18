import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RankCard } from "@/components/RankCard";
import { motion } from "framer-motion";

export default function Store() {
  const ranks = [
    {
      name: "Static",
      price: 79,
      color: "#94a3b8", // zinc-400
      features: [
        "Prefix [Static] in chat",
        "2 Sethomes",
        "Access to /workbench",
        "Join full server"
      ]
    },
    {
      name: "Ronin",
      price: 199,
      color: "#3b82f6", // blue-500
      features: [
        "Prefix [Ronin] in chat",
        "4 Sethomes",
        "Keep XP on death",
        "Access to /enderchest",
        "Priority Queue"
      ]
    },
    {
      name: "Immortal",
      price: 349,
      color: "#ef4444", // red-500
      features: [
        "Prefix [Immortal] in chat",
        "8 Sethomes",
        "Fly in Lobby",
        "Colored Chat",
        "Access to /hat",
        "5% Shop Discount"
      ]
    },
    {
      name: "Celestial",
      price: 449,
      color: "#a855f7", // purple-500
      features: [
        "Prefix [Celestial] in chat",
        "12 Sethomes",
        "Access to /feed",
        "Access to /heal",
        "10% Shop Discount",
        "Custom Join Message"
      ]
    },
    {
      name: "VIP RANK",
      price: 699,
      color: "#f59e0b", // amber-500
      isVip: true,
      features: [
        "Prefix [VIP] in chat",
        "Unlimited Sethomes",
        "Access to /fly (Survival)",
        "Access to /god",
        "Create Player Warps",
        "20% Shop Discount",
        "Personal NPC at Spawn"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black font-display text-white mb-6"
            >
              STORE <span className="text-primary neon-text">RANKS</span>
            </motion.h1>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Support the server and unlock exclusive perks. All ranks are lifetime purchases.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {ranks.map((rank, idx) => (
              <motion.div
                key={rank.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <RankCard {...rank} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
