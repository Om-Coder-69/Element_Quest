import { useGameStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';

export function CurrentElement() {
  const { currentElementToPlace } = useGameStore();

  if (!currentElementToPlace) {
    return (
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur shadow-2xl p-6 rounded-2xl border-2 border-green-400 text-center animate-bounce">
        <h3 className="text-xl font-bold text-green-600">Mission Complete!</h3>
        <p className="text-muted-foreground">All assigned elements placed.</p>
      </div>
    );
  }

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentElementToPlace.number}
          initial={{ y: 50, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -50, opacity: 0, scale: 0.8 }}
          className="bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-2xl border-4 border-primary/20"
        >
          <div className="bg-gradient-to-br from-primary to-purple-600 text-white w-40 h-40 rounded-xl flex flex-col items-center justify-center shadow-inner relative overflow-hidden group cursor-grab active:cursor-grabbing">
            <div className="absolute top-2 left-3 text-sm opacity-80 font-mono">{currentElementToPlace.number}</div>
            <div className="absolute top-2 right-3 text-[10px] opacity-70 font-mono">{currentElementToPlace.electron_configuration}</div>
            
            <div className="text-5xl font-bold mb-1 mt-2">{currentElementToPlace.symbol}</div>
            <div className="text-sm font-medium opacity-90">{currentElementToPlace.name}</div>
            <div className="text-[10px] opacity-70 mt-1">{currentElementToPlace.category}</div>

            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <div className="absolute -right-8 -top-8 w-16 h-16 bg-white/20 rotate-45 blur-xl" />
          </div>
          <div className="mt-2 text-center pb-1">
             <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider animate-pulse">Select Position on Grid</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
