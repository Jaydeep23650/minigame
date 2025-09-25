'use client';

import { useState, useEffect, useCallback } from 'react';
import GameGrid from '../components/GameGrid';
import GameControls from '../components/GameControls';
import GameStatus from '../components/GameStatus';
import GameOverPopup from '../components/GameOverPopup';

const GRID_SIZE = 8;
const INITIAL_GHOST_COUNT = 6;

export default function Home() {
  const [gameState, setGameState] = useState({
    king: { x: 0, y: 0 },
    magicStick: { x: 4, y: 4 },
    ghosts: [],
    gameStatus: 'playing', // 'playing', 'won', 'lost'
    level: 1,
    score: 0
  });

  const [gameStarted, setGameStarted] = useState(false);
  const [gameLoop, setGameLoop] = useState(null);

  // Initialize ghosts
  const initializeGhosts = useCallback(() => {
    const ghosts = [];
    for (let i = 0; i < INITIAL_GHOST_COUNT; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * GRID_SIZE);
        y = Math.floor(Math.random() * GRID_SIZE);
      } while (
        (x === gameState.king.x && y === gameState.king.y) ||
        (x === gameState.magicStick.x && y === gameState.magicStick.y) ||
        ghosts.some(ghost => ghost.x === x && ghost.y === y)
      );
      ghosts.push({ x, y, id: i });
    }
    return ghosts;
  }, [gameState.king, gameState.magicStick]);

  // Start new game
  const startGame = () => {
    const newGhosts = initializeGhosts();
    setGameState({
      king: { x: 0, y: 0 },
      magicStick: { x: 4, y: 4 },
      ghosts: newGhosts,
      gameStatus: 'playing',
      level: 1,
      score: 0
    });
    setGameStarted(true);
    
    // Start ghost movement loop
    const interval = setInterval(() => {
      moveGhosts();
    }, 2000); // Move ghosts every 2 seconds for smoother animation
    
    setGameLoop(interval);
  };

  // Stop game
  const stopGame = () => {
    if (gameLoop) {
      clearInterval(gameLoop);
      setGameLoop(null);
    }
    setGameStarted(false);
  };

  // Close popup and reset game
  const closePopup = () => {
    setGameState(prevState => ({
      ...prevState,
      gameStatus: 'playing'
    }));
  };

  // Move king to clicked cell (only if adjacent)
  const moveKingToCell = (x, y) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prevState => {
      const currentKing = prevState.king;
      
      // Check if the clicked cell is adjacent to current king position
      const dx = Math.abs(x - currentKing.x);
      const dy = Math.abs(y - currentKing.y);
      
      // Only allow moves to adjacent cells (one step in any direction)
      if (dx + dy !== 1) {
        // Not an adjacent cell, ignore the click
        return prevState;
      }
      
      // Check if the new position is within grid bounds
      if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) {
        return prevState;
      }

      const newKing = { x, y };

      // Check if king reached magic stick
      if (newKing.x === prevState.magicStick.x && newKing.y === prevState.magicStick.y) {
        // King gets magic stick and can now kill ghosts
        return {
          ...prevState,
          king: newKing,
          score: prevState.score + 100
        };
      }

      // Check if king is caught by ghost
      const caughtByGhost = prevState.ghosts.some(ghost => 
        ghost.x === newKing.x && ghost.y === newKing.y
      );

      if (caughtByGhost) {
        return {
          ...prevState,
          king: newKing,
          gameStatus: 'lost'
        };
      }

      return {
        ...prevState,
        king: newKing
      };
    });
  };

  // Move ghosts towards the king with improved AI
  const moveGhosts = useCallback(() => {
    setGameState(prevState => {
      if (prevState.gameStatus !== 'playing') return prevState;

      const newGhosts = prevState.ghosts.map(ghost => {
        // Calculate direction to king
        const dx = prevState.king.x - ghost.x;
        const dy = prevState.king.y - ghost.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        let newX = ghost.x;
        let newY = ghost.y;
        
        // Add some randomness to make ghosts less predictable and smoother
        const randomFactor = Math.random();
        
        if (distance > 0) {
          // 70% chance to move towards king, 30% random for smoother movement
          if (randomFactor < 0.7) {
            // Move towards king
            if (Math.abs(dx) > Math.abs(dy)) {
              newX += dx > 0 ? 1 : -1;
            } else if (dy !== 0) {
              newY += dy > 0 ? 1 : -1;
            }
          } else {
            // Random movement for more natural behavior
            const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
            const randomDir = directions[Math.floor(Math.random() * directions.length)];
            newX += randomDir[0];
            newY += randomDir[1];
          }
        } else {
          // Random movement if at same position
          const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
          const randomDir = directions[Math.floor(Math.random() * directions.length)];
          newX += randomDir[0];
          newY += randomDir[1];
        }
        
        // Keep within grid bounds
        newX = Math.max(0, Math.min(GRID_SIZE - 1, newX));
        newY = Math.max(0, Math.min(GRID_SIZE - 1, newY));
        
        return { ...ghost, x: newX, y: newY };
      });

      // Check if any ghost caught the king
      const kingCaught = newGhosts.some(ghost => 
        ghost.x === prevState.king.x && ghost.y === prevState.king.y
      );

      if (kingCaught) {
        return {
          ...prevState,
          ghosts: newGhosts,
          gameStatus: 'lost'
        };
      }

      return {
        ...prevState,
        ghosts: newGhosts
      };
    });
  }, []);

  // Kill ghosts when king has magic stick
  const killGhosts = () => {
    if (gameState.gameStatus !== 'playing') return;
    
    setGameState(prevState => {
      // Check if king has magic stick (is at magic stick position)
      const hasMagicStick = prevState.king.x === prevState.magicStick.x && 
                           prevState.king.y === prevState.magicStick.y;
      
      if (!hasMagicStick) return prevState;

      // Remove all ghosts
      const newScore = prevState.score + (prevState.ghosts.length * 50);
      
      // Check if all ghosts are killed
      if (prevState.ghosts.length === 0) {
        return {
          ...prevState,
          gameStatus: 'won',
          score: newScore
        };
      }

      return {
        ...prevState,
        ghosts: [],
        score: newScore
      };
    });
  };

  // Handle keyboard input (only for magic stick)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!gameStarted || gameState.gameStatus !== 'playing') return;
      
      if (e.key === ' ') {
        e.preventDefault();
        killGhosts();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStarted, gameState.gameStatus]);

  // Cleanup game loop on unmount
  useEffect(() => {
    return () => {
      if (gameLoop) {
        clearInterval(gameLoop);
      }
    };
  }, [gameLoop]);

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="text-center mb-8">
        <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          👑 King's Quest
        </h1>
        <p className="text-xl text-blue-200 mb-6">
          Help the King reach the Magic Stick and defeat all ghosts!
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
        <GameStatus 
          gameState={gameState} 
          gameStarted={gameStarted}
          onStartGame={startGame}
          onStopGame={stopGame}
        />
        
        {gameStarted && (
          <>
            <GameGrid 
              gameState={gameState}
              gridSize={GRID_SIZE}
              onCellClick={moveKingToCell}
            />
            <GameControls 
              onKillGhosts={killGhosts}
              gameStatus={gameState.gameStatus}
            />
          </>
        )}
      </div>

      <div className="mt-8 text-center text-blue-200">
        <p className="text-lg mb-2">🎮 Controls:</p>
        <p className="text-sm">Click on green cells to move King one step • Space to use Magic Stick</p>
      </div>

      {/* Game Over Popup */}
      <GameOverPopup 
        gameStatus={gameState.gameStatus}
        onClose={closePopup}
        onRestart={startGame}
      />
    </div>
  );
}
