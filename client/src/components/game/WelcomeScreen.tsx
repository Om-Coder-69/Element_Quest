import { useState } from 'react';
import { useGameStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles } from 'lucide-react';

export function WelcomeScreen() {
  const [name, setName] = useState('');
  const setUserName = useGameStore(state => state.setUserName);
  const resetGame = useGameStore(state => state.resetGame);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setUserName(name);
      resetGame();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 bg-white/80 dark:bg-black/40 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 max-w-md w-full mx-4 text-center"
      >
        <div className="mb-6 flex justify-center">
          <div className="w-20 h-20 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center shadow-lg transform rotate-12">
            <span className="text-4xl font-bold text-white">Pt</span>
          </div>
        </div>
        
        <h1 className="text-4xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          Periodic Quest
        </h1>
        <p className="text-muted-foreground mb-8 text-lg">
          Master the elements. Build the universe.
        </p>

        <form onSubmit={handleStart} className="space-y-4">
          <div className="relative">
            <Input 
              type="text" 
              placeholder="Enter your scientist name..." 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 text-lg text-center rounded-xl border-2 focus-visible:ring-primary/50"
              required
            />
          </div>
          
          <Button 
            type="submit" 
            size="lg"
            className="w-full h-12 text-lg rounded-xl font-bold bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity"
            disabled={!name.trim()}
          >
            Start Mission <Sparkles className="ml-2 w-5 h-5" />
          </Button>
        </form>
      </motion.div>
    </div>
  );
}
