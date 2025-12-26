import { useState, useEffect } from 'react';
import { useGameStore } from '@/lib/store';
import { periodicTableData } from '@/lib/periodic-data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, ArrowRight, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { cn } from '@/lib/utils';

export function QuizModal() {
  const { gameMode, setGameMode, placedElements, addXp } = useGameStore();
  const [question, setQuestion] = useState<any>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    if (gameMode === 'quiz' && !question) {
      generateQuestion();
    }
  }, [gameMode]);

  const generateQuestion = () => {
    const availableElements = periodicTableData.filter(e => placedElements.includes(e.number));
    const pool = availableElements.length > 3 ? availableElements : periodicTableData.slice(0, 10);
    
    // Choose between 3 types of questions now
    const rand = Math.random();
    let type: 'symbol' | 'trend' | 'config';
    if (rand < 0.33) type = 'symbol';
    else if (rand < 0.66) type = 'trend';
    else type = 'config';
    
    if (type === 'symbol') {
      const target = pool[Math.floor(Math.random() * pool.length)];
      setQuestion({
        type: 'symbol',
        text: `What is the symbol for ${target.name}?`,
        correctAnswer: target.symbol,
        options: generateOptions(target.symbol, 'symbol')
      });
    } else if (type === 'trend') {
      const e1 = pool[Math.floor(Math.random() * pool.length)];
      let e2 = pool[Math.floor(Math.random() * pool.length)];
      while(e2 === e1) e2 = pool[Math.floor(Math.random() * pool.length)];
      
      const answer = (e1.atomic_radius || 0) > (e2.atomic_radius || 0) ? e1.name : e2.name;
      
      setQuestion({
        type: 'trend',
        text: `Which element has a larger atomic radius?`,
        correctAnswer: answer,
        options: [e1.name, e2.name].sort(() => Math.random() - 0.5)
      });
    } else {
      // Configuration Question
      const target = pool[Math.floor(Math.random() * pool.length)];
      setQuestion({
        type: 'config',
        text: `What is the electronic configuration for element #${target.number} (${target.name})?`,
        correctAnswer: target.electron_configuration,
        options: generateOptions(target.electron_configuration, 'config')
      });
    }
    
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const generateOptions = (correct: string, category: 'symbol' | 'config') => {
    const opts = new Set([correct]);
    while(opts.size < 4) {
      const randomEl = periodicTableData[Math.floor(Math.random() * periodicTableData.length)];
      const randomValue = category === 'symbol' ? randomEl.symbol : randomEl.electron_configuration;
      opts.add(randomValue);
    }
    return Array.from(opts).sort(() => Math.random() - 0.5);
  };

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return;
    setSelectedAnswer(answer);
    
    const correct = answer === question.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      addXp(50);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const handleNext = () => {
    generateQuestion();
  };

  const handleClose = () => {
    setGameMode('placement');
    setQuestion(null);
  };

  if (gameMode !== 'quiz') return null;

  return (
    <Dialog open={gameMode === 'quiz'} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-2 border-primary/20">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Trophy className="text-yellow-500" />
            Pop Quiz!
          </DialogTitle>
        </DialogHeader>

        {question && (
          <div className="py-6 space-y-6">
            <h3 className="text-xl font-medium text-center">{question.text}</h3>
            
            <div className="grid grid-cols-1 gap-3">
              {question.options.map((opt: string) => (
                <Button
                  key={opt}
                  variant={selectedAnswer === opt 
                    ? (isCorrect ? "default" : "destructive") 
                    : "outline"}
                  className={cn(
                    "h-auto py-4 px-6 text-lg font-bold transition-all break-all whitespace-normal",
                    selectedAnswer === opt && isCorrect && "bg-green-500 hover:bg-green-600",
                    selectedAnswer && selectedAnswer !== opt && opt === question.correctAnswer && "ring-2 ring-green-500 bg-green-50 dark:bg-green-900/20"
                  )}
                  onClick={() => handleAnswer(opt)}
                  disabled={!!selectedAnswer}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}

        <DialogFooter className="sm:justify-between items-center">
          <Button variant="ghost" onClick={handleClose} size="sm">
            <X className="w-4 h-4 mr-2" /> End Quiz
          </Button>
          
          {selectedAnswer && (
            <Button onClick={handleNext} className="animate-in fade-in slide-in-from-right-4">
              Next Question <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
