import { useGameStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Trophy, Star, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HUD() {
  const { userName, xp, level, resetGame, placedElements } = useGameStore();

  return (
    <motion.div 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 p-4"
    >
      <div className="max-w-7xl mx-auto bg-white/80 dark:bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/20 p-4 flex items-center justify-between">
        
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Scientist</span>
            <span className="font-bold text-lg text-foreground">{userName}</span>
          </div>
        </div>

        <div className="flex items-center gap-8 flex-1 justify-center">
          {/* Level Badge */}
          <div className="flex items-center gap-3 bg-secondary/10 px-4 py-2 rounded-xl">
            <div className="bg-secondary text-white p-2 rounded-lg">
              <Trophy className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-secondary font-bold uppercase">Level</span>
              <span className="text-xl font-bold leading-none">{level}</span>
            </div>
          </div>

          {/* XP Bar */}
          <div className="flex flex-col w-48 gap-1">
            <div className="flex justify-between text-xs font-bold px-1">
              <span className="text-muted-foreground">XP Progress</span>
              <span className="text-primary">{xp} XP</span>
            </div>
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((xp % 100), 100)}%` }}
                className="h-full bg-gradient-to-r from-primary to-purple-400 rounded-full"
              />
            </div>
          </div>
          
          {/* Elements Count */}
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-accent fill-accent" />
            <span className="font-bold">{placedElements.length} <span className="text-muted-foreground font-normal">/ 118</span></span>
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => {
             if(confirm("Restart mission? Progress will be lost.")) resetGame();
          }}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
}
