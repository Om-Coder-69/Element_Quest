import { useGameStore } from '@/lib/store';
import { WelcomeScreen } from '@/components/game/WelcomeScreen';
import { HUD } from '@/components/game/HUD';
import { PeriodicTable } from '@/components/game/PeriodicTable';
import { CurrentElement } from '@/components/game/CurrentElement';
import { QuizModal } from '@/components/game/QuizModal';
import { Button } from '@/components/ui/button';
import { BrainCircuit, Eye, Atom, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Game() {
  const userName = useGameStore(state => state.userName);
  const { setGameMode, viewMode, setViewMode } = useGameStore();

  if (!userName) {
    return <WelcomeScreen />;
  }

  return (
    <div className="min-h-screen bg-background pb-20 pt-24 overflow-hidden relative">
      <HUD />
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4 z-20 relative">
        <Button 
          onClick={() => setGameMode('quiz')}
          className="bg-white/80 backdrop-blur text-primary hover:bg-white border border-primary/20 shadow-lg rounded-full px-6"
        >
          <BrainCircuit className="w-4 h-4 mr-2" />
          Pop Quiz
        </Button>

        <div className="flex bg-white/50 backdrop-blur rounded-full p-1 border border-white/20">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode('standard')}
            className={cn("rounded-full px-4", viewMode === 'standard' && "bg-white shadow text-primary")}
          >
            <Eye className="w-4 h-4 mr-2" /> View
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode('radius')}
            className={cn("rounded-full px-4", viewMode === 'radius' && "bg-white shadow text-blue-500")}
          >
            <Atom className="w-4 h-4 mr-2" /> Size
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewMode('electronegativity')}
            className={cn("rounded-full px-4", viewMode === 'electronegativity' && "bg-white shadow text-purple-500")}
          >
            <Zap className="w-4 h-4 mr-2" /> EN
          </Button>
        </div>
      </div>

      <PeriodicTable />
      <CurrentElement />
      <QuizModal />
      
      <div className="fixed bottom-4 right-4 text-xs text-muted-foreground opacity-50 font-mono">
        Dev: Om Mittal
      </div>
    </div>
  );
}
