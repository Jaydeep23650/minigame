'use client';

import { useState, useEffect } from 'react';
import AnimatedGhost from './AnimatedGhost';

export default function GameGrid({ gameState, gridSize, onCellClick }) {
  const { king, magicStick, ghosts } = gameState;
  const [ghostMovement, setGhostMovement] = useState({});
  const [previousGhosts, setPreviousGhosts] = useState([]);

  // Track ghost movement for animations
  useEffect(() => {
    if (previousGhosts.length > 0) {
      const newMovement = {};
      ghosts.forEach(ghost => {
        const prevGhost = previousGhosts.find(pg => pg.id === ghost.id);
        if (prevGhost && (prevGhost.x !== ghost.x || prevGhost.y !== ghost.y)) {
          newMovement[ghost.id] = true;
        }
      });
      
      if (Object.keys(newMovement).length > 0) {
        setGhostMovement(newMovement);
        // Reset movement state after animation (longer duration for smoother effect)
        setTimeout(() => {
          setGhostMovement({});
        }, 800);
      }
    }
    setPreviousGhosts([...ghosts]);
  }, [ghosts]); // Remove previousGhosts from dependency array

  // Check if a cell is a valid move for the king
  const isValidMove = (x, y) => {
    const dx = Math.abs(x - king.x);
    const dy = Math.abs(y - king.y);
    return dx + dy === 1; // Adjacent cell
  };

  const renderCell = (x, y) => {
    // Check what's in this cell
    if (king.x === x && king.y === y) {
      return (
        <div className="w-full h-full flex items-center justify-center text-2xl animate-pulse">
          👑
        </div>
      );
    }
    
    if (magicStick.x === x && magicStick.y === y) {
      return (
        <div className="w-full h-full flex items-center justify-center text-2xl animate-bounce">
          🪄
        </div>
      );
    }
    
    const ghost = ghosts.find(ghost => ghost.x === x && ghost.y === y);
    if (ghost) {
      return (
        <AnimatedGhost 
          ghost={ghost} 
          isMoving={ghostMovement[ghost.id] || false} 
        />
      );
    }
    
    return null;
  };

  return (
    <div className="flex justify-center mb-6">
      <div 
        className="grid gap-1 p-4 bg-gray-800 rounded-lg shadow-inner border-2 border-gray-600"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          width: '400px',
          height: '400px',
          minWidth: '400px',
          minHeight: '400px',
          maxWidth: '400px',
          maxHeight: '400px'
        }}
      >
        {Array.from({ length: gridSize * gridSize }, (_, index) => {
          const x = index % gridSize;
          const y = Math.floor(index / gridSize);
          
          const isValid = isValidMove(x, y);
          const isKing = king.x === x && king.y === y;
          const hasGhost = ghosts.some(ghost => ghost.x === x && ghost.y === y);
          const hasMagicStick = magicStick.x === x && magicStick.y === y;
          
          // Determine cell styling based on content and validity
          let cellClass = "bg-gray-700 border border-gray-600 rounded-sm transition-colors duration-200 flex items-center justify-center relative";
          
          if (isKing) {
            cellClass += " bg-yellow-600 border-yellow-400";
          } else if (hasMagicStick) {
            cellClass += " bg-purple-600 border-purple-400";
          } else if (hasGhost) {
            cellClass += " bg-red-600 border-red-400 transition-all duration-500 ease-in-out";
          } else if (isValid) {
            cellClass += " bg-green-600 border-green-400 hover:bg-green-500 cursor-pointer";
          } else {
            cellClass += " hover:bg-gray-600 cursor-not-allowed";
          }

          return (
            <div
              key={`${x}-${y}`}
              className={cellClass}
              style={{ 
                height: '44px', 
                width: '44px',
                minHeight: '44px', 
                minWidth: '44px',
                maxHeight: '44px',
                maxWidth: '44px'
              }}
              onClick={() => onCellClick && onCellClick(x, y)}
              title={isValid ? "Click to move King here" : "Invalid move"}
            >
              {renderCell(x, y)}
            </div>
          );
        })}
      </div>
    </div>
  );
}
