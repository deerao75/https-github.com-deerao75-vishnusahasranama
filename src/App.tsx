import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Home, BookOpen, Info } from 'lucide-react';
import { shlokas, Shloka } from './data/shlokas';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [currentIndex, setCurrentIndex] = React.useState(-1); // -1 is landing page
  const [showList, setShowList] = React.useState(false);

  const nextShloka = () => {
    if (currentIndex < shlokas.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevShloka = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const goToHome = () => {
    setCurrentIndex(-1);
    setShowList(false);
  };

  const goToShloka = (index: number) => {
    setCurrentIndex(index);
    setShowList(false);
  };

  return (
    <div className="min-h-screen bg-spiritual-cream selection:bg-spiritual-saffron/30">
      <AnimatePresence mode="wait">
        {currentIndex === -1 ? (
          <LandingPage key="landing" onStart={() => setCurrentIndex(0)} onShowList={() => setShowList(true)} />
        ) : (
          <ShlokaView
            key="shloka"
            shloka={shlokas[currentIndex]}
            onNext={nextShloka}
            onPrev={prevShloka}
            onHome={goToHome}
            onShowList={() => setShowList(true)}
            isFirst={currentIndex === 0}
            isLast={currentIndex === shlokas.length - 1}
            total={shlokas.length}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showList && (
          <ShlokaList 
            onClose={() => setShowList(false)} 
            onSelect={goToShloka} 
            currentIndex={currentIndex}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function LandingPage({ onStart, onShowList }: { onStart: () => void; onShowList: () => void; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen p-6 text-center relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-spiritual-saffron rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-spiritual-gold rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="z-10"
      >
        <div className="mb-8 inline-block p-4 rounded-full bg-spiritual-saffron/10 border border-spiritual-saffron/20">
          <BookOpen className="w-12 h-12 text-spiritual-saffron" />
        </div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-spiritual-deep mb-4 tracking-tight">
          ಶ್ರೀ ವಿಷ್ಣು ಸಹಸ್ರನಾಮ
        </h1>
        <h2 className="text-2xl md:text-3xl font-hindi text-spiritual-saffron mb-2">
          श्री विष्णु सहस्रनाम
        </h2>
        <h3 className="text-xl font-serif text-spiritual-gold mb-8 uppercase tracking-widest">
          Vishnu Sahasranama
        </h3>
        <p className="max-w-md mx-auto text-spiritual-deep/70 mb-12 leading-relaxed italic font-serif">
          "The thousand names of Lord Vishnu, the protector of the universe."
        </p>
        
        <div className="flex flex-col gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="bg-spiritual-saffron text-white px-12 py-4 rounded-full text-xl font-semibold shadow-lg shadow-spiritual-saffron/20 hover:bg-spiritual-saffron/90 transition-colors flex flex-col items-center gap-1 mx-auto"
          >
            <span className="flex items-center gap-2">
              ಪಾರಂಭಿಸಿ / प्रारंभ करें
              <ChevronRight className="w-6 h-6" />
            </span>
            <span className="text-xs uppercase tracking-widest opacity-80">Start Reading</span>
          </motion.button>

          <button 
            onClick={onShowList}
            className="text-spiritual-deep/60 hover:text-spiritual-saffron transition-colors font-serif flex items-center gap-2 justify-center"
          >
            <BookOpen className="w-4 h-4" />
            ಶ್ಲೋಕಗಳ ಪಟ್ಟಿ / श्लोकों की सूची / Shloka List
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-0 right-0 text-center text-spiritual-deep/40 text-sm font-serif">
        108 Shlokas with Full Meanings
      </div>
    </motion.div>
  );
}

function ShlokaList({ onClose, onSelect, currentIndex }: { onClose: () => void; onSelect: (idx: number) => void; currentIndex: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-spiritual-deep/90 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-spiritual-cream w-full max-w-2xl h-[80vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl"
      >
        <div className="p-6 border-b border-spiritual-gold/20 flex items-center justify-between bg-white/50">
          <h2 className="text-2xl font-serif font-bold text-spiritual-deep">ಶ್ಲೋಕಗಳ ಪಟ್ಟಿ / Shloka List</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-spiritual-saffron/10 text-spiritual-deep">
            <ChevronLeft className="w-6 h-6 rotate-90" />
          </button>
        </div>
        <div className="flex-grow overflow-y-auto p-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {shlokas.map((s, idx) => (
            <button
              key={s.number}
              onClick={() => onSelect(idx)}
              className={cn(
                "p-4 rounded-xl border transition-all font-serif font-bold text-center",
                currentIndex === idx
                  ? "bg-spiritual-saffron text-white border-spiritual-saffron shadow-lg shadow-spiritual-saffron/20"
                  : "bg-white text-spiritual-deep border-spiritual-gold/20 hover:border-spiritual-saffron/50"
              )}
            >
              Shloka {s.number}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function ShlokaView({ 
  shloka, 
  onNext, 
  onPrev, 
  onHome, 
  onShowList,
  isFirst, 
  isLast,
  total
}: { 
  shloka: Shloka; 
  onNext: () => void; 
  onPrev: () => void; 
  onHome: () => void;
  onShowList: () => void;
  isFirst: boolean;
  isLast: boolean;
  total: number;
  key?: string;
}) {
  const formatShloka = (text: string) => {
    // Regex to find the number part like || 1 || or ॥ १ ॥
    const numberRegex = /(\|\||॥)\s*[\u0966-\u096F\u0CE6-\u0CEF0-9]+\s*(\|\||॥)/;
    const match = text.match(numberRegex);
    
    if (match) {
      const numberPart = match[0];
      const shlokaPart = text.replace(numberRegex, '').trim();
      return { shlokaPart, numberPart };
    }
    return { shlokaPart: text, numberPart: '' };
  };

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 50;
    if (info.offset.x < -threshold && !isLast) {
      onNext();
    } else if (info.offset.x > threshold && !isFirst) {
      onPrev();
    }
  };

  const sanskrit = formatShloka(shloka.sanskrit);
  const kannada = formatShloka(shloka.kannadaShloka);

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className="max-w-2xl mx-auto min-h-screen flex flex-col p-4 md:p-8 cursor-grab active:cursor-grabbing"
    >
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <button 
          onClick={onHome}
          className="p-2 rounded-full hover:bg-spiritual-saffron/10 text-spiritual-deep/60 transition-colors"
        >
          <Home className="w-6 h-6" />
        </button>
        <button 
          onClick={onShowList}
          className="text-spiritual-saffron font-serif font-bold text-lg flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          Shloka {shloka.number} / {total}
          <ChevronLeft className="w-4 h-4 -rotate-90" />
        </button>
        <button className="p-2 rounded-full hover:bg-spiritual-saffron/10 text-spiritual-deep/60 transition-colors">
          <Info className="w-6 h-6" />
        </button>
      </header>

      {/* Shloka Content */}
      <div className="flex-1 flex flex-col justify-center gap-12 py-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <p className="text-lg md:text-xl font-serif leading-relaxed text-spiritual-deep whitespace-pre-line">
              {kannada.shlokaPart}
            </p>
            {kannada.numberPart && (
              <p className="text-lg md:text-xl font-serif text-spiritual-saffron opacity-80">
                {kannada.numberPart}
              </p>
            )}
          </div>
          <div className="w-16 h-px bg-spiritual-saffron/30 mx-auto" />
          <div className="space-y-4">
            <p className="text-xl md:text-2xl font-serif leading-relaxed text-spiritual-deep whitespace-pre-line">
              {sanskrit.shlokaPart}
            </p>
            {sanskrit.numberPart && (
              <p className="text-lg md:text-xl font-serif text-spiritual-saffron opacity-80">
                {sanskrit.numberPart}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="flex-grow flex flex-col justify-center">
        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-spiritual-gold/20 shadow-xl shadow-spiritual-gold/5 relative">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-spiritual-gold/30 rounded-tr-3xl" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-spiritual-gold/30 rounded-bl-3xl" />

          <div className="space-y-8">
            <section>
              <h3 className="text-xs uppercase tracking-widest text-spiritual-saffron font-bold mb-3 flex items-center gap-2">
                <span className="w-4 h-[1px] bg-spiritual-saffron" />
                ಕನ್ನಡ ಅರ್ಥ
              </h3>
              <p className="meaning-text kannada text-spiritual-deep/90 text-justify">
                {shloka.kannadaMeaning}
              </p>
            </section>

            <section>
              <h3 className="text-xs uppercase tracking-widest text-spiritual-saffron font-bold mb-3 flex items-center gap-2">
                <span className="w-4 h-[1px] bg-spiritual-saffron" />
                हिन्दी अर्थ
              </h3>
              <p className="meaning-text hindi text-spiritual-deep/90 text-justify">
                {shloka.hindiMeaning}
              </p>
            </section>

            <section>
              <h3 className="text-xs uppercase tracking-widest text-spiritual-saffron font-bold mb-3 flex items-center gap-2">
                <span className="w-4 h-[1px] bg-spiritual-saffron" />
                English Meaning
              </h3>
              <p className="meaning-text font-serif italic text-spiritual-deep/80 text-justify">
                {shloka.englishMeaning}
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer Navigation */}
      <footer className="mt-8 flex items-center justify-between gap-4">
        <button
          disabled={isFirst}
          onClick={onPrev}
          className={cn(
            "flex-1 flex flex-col items-center justify-center py-3 rounded-2xl font-serif font-bold transition-all",
            isFirst 
              ? "bg-spiritual-deep/5 text-spiritual-deep/20 cursor-not-allowed" 
              : "bg-white text-spiritual-deep border border-spiritual-gold/20 hover:border-spiritual-saffron/50 active:scale-95"
          )}
        >
          <span className="flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" />
            ಹಿಂದಿನ / पिछला
          </span>
          <span className="text-[10px] uppercase tracking-widest opacity-60">Previous</span>
        </button>
        <button
          disabled={isLast}
          onClick={onNext}
          className={cn(
            "flex-1 flex flex-col items-center justify-center py-3 rounded-2xl font-serif font-bold transition-all",
            isLast 
              ? "bg-spiritual-deep/5 text-spiritual-deep/20 cursor-not-allowed" 
              : "bg-spiritual-saffron text-white shadow-lg shadow-spiritual-saffron/20 hover:bg-spiritual-saffron/90 active:scale-95"
          )}
        >
          <span className="flex items-center gap-1">
            ಮುಂದಿನ / अगला
            <ChevronRight className="w-4 h-4" />
          </span>
          <span className="text-[10px] uppercase tracking-widest opacity-80">Next</span>
        </button>
      </footer>

      {/* Progress Bar */}
      <div className="mt-8 h-1 bg-spiritual-deep/5 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-spiritual-saffron"
          initial={{ width: 0 }}
          animate={{ width: `${(shloka.number / total) * 100}%` }}
        />
      </div>
    </motion.div>
  );
}
