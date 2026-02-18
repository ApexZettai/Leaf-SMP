import { useState } from "react";
import { useCreateUpdate } from "@/hooks/use-updates";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Loader2, Lock, FileText, Type } from "lucide-react";

export default function AdminUpdate() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  
  const { mutate, isPending } = useCreateUpdate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !content || !password) {
      toast({
        title: "Missing Fields",
        description: "Please fill in all fields including the admin password.",
        variant: "destructive"
      });
      return;
    }

    mutate(
      { title, content, password },
      {
        onSuccess: () => {
          toast({
            title: "Update Published",
            description: "Your update is now live on the homepage.",
            className: "bg-primary text-black font-bold"
          });
          setLocation("/");
        },
        onError: (error) => {
          toast({
            title: "Authentication Failed",
            description: error.message,
            variant: "destructive"
          });
        }
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary via-zinc-950 to-zinc-950" />
      
      <Card className="w-full max-w-lg bg-zinc-900/80 border-zinc-800 backdrop-blur-xl relative z-10 shadow-2xl">
        <CardHeader className="space-y-1 text-center border-b border-white/5 pb-6">
          <CardTitle className="text-3xl font-display font-bold text-white">Admin Console</CardTitle>
          <p className="text-zinc-500">Post a new update to the server billboard</p>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <Type className="w-4 h-4 text-primary" /> Title
              </label>
              <Input 
                placeholder="e.g. New Survival Map Released!" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-zinc-950 border-zinc-800 focus:border-primary/50 text-white placeholder:text-zinc-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" /> Content
              </label>
              <Textarea 
                placeholder="Write your update details here..." 
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[150px] bg-zinc-950 border-zinc-800 focus:border-primary/50 text-white placeholder:text-zinc-600"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" /> Admin Password
              </label>
              <Input 
                type="password"
                placeholder="••••••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-zinc-950 border-zinc-800 focus:border-primary/50 text-white placeholder:text-zinc-600"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-primary text-black font-bold hover:bg-primary/90 mt-4"
              disabled={isPending}
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Publishing...
                </>
              ) : (
                "Publish Update"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
