import { useState, useRef } from 'react';
import { motion } from 'motion/react';

const photos = [
  'https://images.unsplash.com/photo-1756847522452-a64fa71fead7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1745602003417-1b34a8d67bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1533426112327-8917a6fb7e98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1755676861135-cdd571473af3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1563066328-386736ee19d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1549118369-2bd909159fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1591703937702-2016d380c8b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1520977432015-95f3c48abed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1738750395222-b68e026d043c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1615943999810-5fc58b688fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bG92ZSUyMG1lbW9yaWVzJTIwaGFwcHklMjBtb21lbnRzJTIwY291cGxlc3xlbnwxfHx8fDE3NzYwOTc5NTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1747446186736-53ff438bc261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bG92ZSUyMG1lbW9yaWVzJTIwaGFwcHklMjBtb21lbnRzJTIwY291cGxlc3xlbnwxfHx8fDE3NzYwOTc5NTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1708666738682-8d180db2c412?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMnx8bG92ZSUyMG1lbW9yaWVzJTIwaGFwcHklMjBtb21lbnRzJTIwY291cGxlc3xlbnwxfHx8fDE3NzYwOTc5NTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1756847522452-a64fa71fead7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1745602003417-1b34a8d67bb3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1533426112327-8917a6fb7e98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1755676861135-cdd571473af3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1563066328-386736ee19d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1549118369-2bd909159fce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1591703937702-2016d380c8b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1520977432015-95f3c48abed2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1738750395222-b68e026d043c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxsb3ZlJTIwbWVtb3JpZXMlMjBoYXBweSUyMG1vbWVudHMlMjBjb3VwbGVzfGVufDF8fHx8MTc3NjA5Nzk1Mnww&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1615943999810-5fc58b688fdf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8bG92ZSUyMG1lbW9yaWVzJTIwaGFwcHklMjBtb21lbnRzJTIwY291cGxlc3xlbnwxfHx8fDE3NzYwOTc5NTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
  'https://images.unsplash.com/photo-1747446186736-53ff438bc261?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMXx8bG92ZSUyMG1lbW9yaWVzJTIwaGFwcHklMjBtb21lbnRzJTIwY291cGxlc3xlbnwxfHx8fDE3NzYwOTc5NTJ8MA&ixlib=rb-4.1.0&q=80&w=400',
];

const heartLayout = [
  { row: 0, col: 1, width: 90, height: 90 },
  { row: 0, col: 2, width: 90, height: 90 },
  { row: 0, col: 4, width: 90, height: 90 },
  { row: 0, col: 5, width: 90, height: 90 },

  { row: 1, col: 0, width: 80, height: 80 },
  { row: 1, col: 1, width: 80, height: 110 },
  { row: 1, col: 2, width: 80, height: 80 },
  { row: 1, col: 3, width: 80, height: 80 },
  { row: 1, col: 4, width: 90, height: 110 },
  { row: 1, col: 5, width: 80, height: 80 },
  { row: 1, col: 6, width: 80, height: 80 },

  { row: 2, col: 0, width: 80, height: 80 },
  { row: 2, col: 1, width: 80, height: 80 },
  { row: 2, col: 2, width: 80, height: 100 },
  { row: 2, col: 3, width: 80, height: 80 },
  { row: 2, col: 4, width: 80, height: 80 },
  { row: 2, col: 5, width: 80, height: 80 },
  { row: 2, col: 6, width: 80, height: 80 },

  { row: 3, col: 1, width: 80, height: 80 },
  { row: 3, col: 2, width: 80, height: 80 },
  { row: 3, col: 3, width: 80, height: 80 },
  { row: 3, col: 4, width: 80, height: 80 },
  { row: 3, col: 5, width: 80, height: 80 },

  { row: 4, col: 2, width: 80, height: 80 },
  { row: 4, col: 3, width: 80, height: 80 },
  { row: 4, col: 4, width: 80, height: 80 },

  { row: 5, col: 3, width: 80, height: 80 },
];

const getRandomStart = () => ({
  x: (Math.random() - 0.5) * 1600,
  y: (Math.random() - 0.5) * 1000,
  rotate: Math.random() * 360 - 180,
  scale: 0,
});

export default function App() {
  const [started, setStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleStart = () => {
    setStarted(true);
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log('Erro ao tocar música:', err));
    }
  };

  return (
    <div className="size-full flex items-center justify-center bg-[#d4c4b0] overflow-hidden">
      <audio ref={audioRef} loop>
        <source src="https://cdn.pixabay.com/audio/2022/03/10/audio_4e8dd94f61.mp3" type="audio/mpeg" />
      </audio>

      <div className="relative bg-white p-8 md:p-16 shadow-2xl max-w-full max-h-full">
        <div className="absolute -top-5 md:-top-8 left-1/2 -translate-x-1/2 w-12 h-5 md:w-20 md:h-8 bg-gradient-to-b from-black/60 to-black/80 rounded-sm shadow-lg" />
        <div className="absolute -top-4 md:-top-6 left-1/2 -translate-x-1/2 w-0.5 h-4 md:h-6 bg-black/50" />

        {!started && (
          <div className="flex items-center justify-center h-[254px] w-[280px] sm:h-[290px] sm:w-[320px] md:h-[580px] md:w-[640px]">
            <motion.button
              onClick={handleStart}
              className="px-7 py-3.5 sm:px-8 sm:py-4 md:px-12 md:py-6 bg-rose-500 text-white rounded-full text-base sm:text-lg md:text-2xl font-semibold shadow-2xl hover:bg-rose-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Criar Coração
            </motion.button>
          </div>
        )}

        {started && (
          <div className="relative h-[254px] w-[280px] sm:h-[290px] sm:w-[320px] md:h-[580px] md:w-[640px]">
            {heartLayout.map((pos, index) => {
              const startPos = getRandomStart();
              const photoIndex = index % photos.length;

              return (
                <motion.div
                  key={index}
                  className="absolute shadow-md overflow-hidden"
                  style={{
                    width: `${(pos.width / 640) * 100}%`,
                    height: `${(pos.height / 580) * 100}%`,
                  }}
                  initial={{
                    left: startPos.x,
                    top: startPos.y,
                    rotate: startPos.rotate,
                    scale: startPos.scale,
                  }}
                  animate={{
                    left: `${(pos.col * 92 / 640) * 100}%`,
                    top: `${(pos.row * 96 / 580) * 100}%`,
                    rotate: 0,
                    scale: 1,
                  }}
                  transition={{
                    duration: 2.5,
                    delay: index * 0.12,
                    type: 'spring',
                    stiffness: 80,
                    damping: 12,
                  }}
                >
                  <img
                    src={photos[photoIndex]}
                    alt={`Momento ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}