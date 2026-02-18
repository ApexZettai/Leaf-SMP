import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";
import { ExternalLink, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface RankCardProps {
  name: string;
  price: number;
  features: string[];
  color: string;
  isVip?: boolean;
}

export function RankCard({ name, price, features, color, isVip = false }: RankCardProps) {
  // UPI Payment Link
  // Using generic ID as per instructions, usually this would be dynamic
  const upiLink = `upi://pay?pa=verchaswaxd@fam&am=${price}&cu=INR`;
  const discordLink = "https://discord.gg/e4n97w5Fk6";

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={cn(
        "relative flex flex-col h-full rounded-2xl p-6 glass-card overflow-hidden group",
        isVip ? "border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.15)]" : "hover:border-primary/50"
      )}
    >
      {/* Background Glow Effect */}
      <div 
        className={cn(
          "absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[80px] opacity-20 transition-opacity duration-500 group-hover:opacity-40",
          isVip ? "bg-amber-500" : `bg-[${color}]`
        )}
      />

      {isVip && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-amber-500 text-black font-bold text-xs px-3 py-1 rounded-b-lg shadow-lg z-10 font-display tracking-widest">
          MOST POPULAR
        </div>
      )}

      <div className="mb-6 relative z-10">
        <h3 className={cn("text-2xl font-bold font-display uppercase tracking-wider mb-2", isVip ? "text-amber-400" : "text-white")}>
          {name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-white">₹{price}</span>
          <span className="text-zinc-500 text-sm">/lifetime</span>
        </div>
      </div>

      <ul className="flex-1 space-y-3 mb-8 relative z-10">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
            <div className={cn("mt-0.5 rounded-full p-0.5", isVip ? "bg-amber-500/20 text-amber-400" : "bg-primary/20 text-primary")}>
              <Check className="w-3 h-3" />
            </div>
            {feature}
          </li>
        ))}
      </ul>

      <Dialog>
        <DialogTrigger asChild>
          <Button 
            className={cn(
              "w-full font-bold tracking-wide transition-all duration-300",
              isVip 
                ? "bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]" 
                : "bg-zinc-800 hover:bg-primary hover:text-black border border-white/10 hover:border-primary/50"
            )}
          >
            BUY NOW
          </Button>
        </DialogTrigger>
        <DialogContent className="bg-zinc-950 border border-white/10 text-white sm:max-w-md p-0 overflow-hidden gap-0">
          <div className="p-6 pb-0 text-center relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
            <h2 className="text-2xl font-bold font-display mb-2">Complete Payment</h2>
            <p className="text-zinc-400 text-sm">Scan the QR code below using any UPI app to purchase the <span className="text-white font-semibold">{name}</span> rank.</p>
          </div>
          
          <div className="p-8 flex flex-col items-center justify-center">
            <div className="bg-white p-4 rounded-xl shadow-2xl relative group">
               <div className="absolute inset-0 bg-primary/20 blur-xl -z-10 group-hover:bg-primary/30 transition-all" />
              <QRCodeSVG 
                value={upiLink} 
                size={200}
                level="H"
                includeMargin={true}
              />
            </div>
            <div className="mt-6 text-center">
              <p className="text-xs font-mono text-zinc-500 bg-zinc-900 px-3 py-1 rounded border border-white/5">
                verchaswaxd@fam
              </p>
            </div>
          </div>

          <div className="p-6 bg-zinc-900/50 border-t border-white/5 flex flex-col gap-3">
            <Button 
              className="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-semibold"
              onClick={() => window.open(discordLink, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              I have paid - Open Discord
            </Button>
            <p className="text-center text-xs text-zinc-500">
              After payment, open a ticket in our Discord to claim your rank.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
