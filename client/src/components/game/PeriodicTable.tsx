import { periodicTableLayout, periodicTableData } from '@/lib/periodic-data';
import { useGameStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

export function PeriodicTable() {
  const { placedElements, placeElement, currentElementToPlace, gameMode, viewMode } = useGameStore();

  const handleCellClick = (elementNumber: number) => {
    if (gameMode !== 'placement') return;
    
    // If it's already placed, maybe show details?
    if (placedElements.includes(elementNumber)) {
        return;
    }

    if (currentElementToPlace?.number === elementNumber) {
      const success = placeElement(elementNumber);
      if (success) {
        toast({
          title: "Correct!",
          description: `You placed ${currentElementToPlace.name}.`,
          className: "bg-green-500 text-white border-none",
        });
      }
    } else {
      if (!currentElementToPlace) return;
      toast({
        title: "Incorrect Position",
        description: "That's not where this element belongs. Try again!",
        variant: "destructive",
      });
    }
  };

  // Helper to determine background color
  const getCellStyle = (element: typeof periodicTableData[0] | undefined, isPlaced: boolean) => {
    if (!element || !isPlaced) return "bg-white/40 dark:bg-white/5 border-dashed border-black/5 dark:border-white/10 hover:bg-white/60 cursor-pointer";

    if (viewMode === 'standard') {
       switch (element.category) {
        case 'alkali metal': return 'bg-red-200 text-red-900 border-red-300 dark:bg-red-900/50 dark:text-red-100 dark:border-red-700';
        case 'alkaline earth metal': return 'bg-orange-200 text-orange-900 border-orange-300 dark:bg-orange-900/50 dark:text-orange-100 dark:border-orange-700';
        case 'transition metal': return 'bg-yellow-100 text-yellow-900 border-yellow-300 dark:bg-yellow-900/50 dark:text-yellow-100 dark:border-yellow-700';
        case 'post-transition metal': return 'bg-green-200 text-green-900 border-green-300 dark:bg-green-900/50 dark:text-green-100 dark:border-green-700';
        case 'metalloid': return 'bg-emerald-200 text-emerald-900 border-emerald-300 dark:bg-emerald-900/50 dark:text-emerald-100 dark:border-emerald-700';
        case 'diatomic nonmetal': return 'bg-blue-200 text-blue-900 border-blue-300 dark:bg-blue-900/50 dark:text-blue-100 dark:border-blue-700';
        case 'noble gas': return 'bg-purple-200 text-purple-900 border-purple-300 dark:bg-purple-900/50 dark:text-purple-100 dark:border-purple-700';
        case 'lanthanide': return 'bg-pink-200 text-pink-900 border-pink-300 dark:bg-pink-900/50 dark:text-pink-100 dark:border-pink-700';
        case 'actinide': return 'bg-rose-200 text-rose-900 border-rose-300 dark:bg-rose-900/50 dark:text-rose-100 dark:border-rose-700';
        default: return 'bg-gray-200 text-gray-900 border-gray-300';
      }
    }

    if (viewMode === 'radius') {
      // Radius: 30pm to ~250pm
      const r = element.atomic_radius || 100;
      // Map 30-250 to color opacity or hue
      // Let's use blue opacity
      const opacity = Math.min(Math.max((r - 30) / (250 - 30), 0.1), 1);
      return `bg-blue-500 text-white border-blue-600`; // Dynamic opacity handled via style
    }

    if (viewMode === 'electronegativity') {
      // EN: 0.7 to 4.0
      const en = element.electronegativity || 0;
      // Map to Red (low) -> Green (high)? Or standard Heatmap?
      // Let's use simple Purple opacity
      const opacity = Math.min(Math.max((en - 0.7) / (4.0 - 0.7), 0.1), 1);
      return `bg-purple-500 text-white border-purple-600`;
    }

    return "bg-gray-200";
  };

  const getDynamicStyle = (element: typeof periodicTableData[0] | undefined) => {
    if (!element) return {};
    if (viewMode === 'radius') {
       const r = element.atomic_radius || 100;
       const intensity = Math.min(Math.max((r - 30) / 220, 0.2), 1);
       return { backgroundColor: `rgba(59, 130, 246, ${intensity})` }; // Blue
    }
    if (viewMode === 'electronegativity') {
       const en = element.electronegativity || 0;
       if (!en) return { backgroundColor: '#e5e7eb', color: '#000' }; // Gray if null
       const intensity = Math.min(Math.max((en - 0.7) / 3.3, 0.2), 1);
       return { backgroundColor: `rgba(168, 85, 247, ${intensity})` }; // Purple
    }
    return {};
  };

  return (
    <div className="w-full max-w-[1400px] mx-auto p-2 overflow-x-auto min-h-[600px] flex items-center justify-center">
      <div 
        className="grid gap-1 p-4 bg-white/50 dark:bg-black/20 backdrop-blur-sm rounded-3xl border border-white/20 relative scale-90 sm:scale-100"
        style={{
          gridTemplateColumns: 'repeat(18, minmax(2.8rem, 1fr))',
          gridTemplateRows: 'repeat(10, minmax(2.8rem, 1fr))'
        }}
      >
        {periodicTableLayout.map((layout) => {
          const element = periodicTableData.find(e => e.number === layout.number);
          const isPlaced = placedElements.includes(layout.number);
          const isTarget = currentElementToPlace?.number === layout.number;
          const baseClass = getCellStyle(element, isPlaced);
          const dynamicStyle = isPlaced ? getDynamicStyle(element) : {};
          
          return (
            <motion.div
              key={layout.number}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => handleCellClick(layout.number)}
              className={cn(
                "rounded-md border flex flex-col items-center justify-center relative transition-all duration-200 select-none",
                "hover:z-10",
                baseClass,
                isPlaced && "cursor-pointer hover:scale-110 shadow-sm",
                isTarget && !isPlaced && "ring-2 ring-primary ring-offset-2 animate-pulse bg-primary/10"
              )}
              style={{
                gridColumn: layout.group,
                gridRow: layout.period,
                aspectRatio: '1/1',
                ...dynamicStyle
              }}
            >
              {isPlaced && element ? (
                <>
                  <span className="text-[9px] absolute top-0.5 left-0.5 opacity-60 leading-none">{element.number}</span>
                  <span className="text-sm sm:text-lg font-bold leading-none">{element.symbol}</span>
                  {viewMode === 'standard' && (
                    <span className="text-[7px] truncate max-w-full px-0.5 opacity-70 hidden sm:block">{element.name}</span>
                  )}
                  {viewMode === 'radius' && (
                    <span className="text-[8px] font-mono opacity-80">{element.atomic_radius}pm</span>
                  )}
                  {viewMode === 'electronegativity' && (
                    <span className="text-[8px] font-mono opacity-80">{element.electronegativity || '-'}</span>
                  )}
                </>
              ) : (
                 <span className="text-[9px] opacity-20">{layout.number}</span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
