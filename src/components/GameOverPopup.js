'use client';

import { useState, useEffect } from 'react';

export default function GameOverPopup({ gameStatus, onClose, onRestart }) {
  const [showPopup, setShowPopup] = useState(false);
  const [showBalloon, setShowBalloon] = useState(false);

  useEffect(() => {
    if (gameStatus === 'won' || gameStatus === 'lost') {
      setShowPopup(true);
      setShowBalloon(true);
      
      // Balloon burst effect after 2 seconds
      const timer = setTimeout(() => {
        setShowBalloon(false);
      }, 2000);
      
      return () => clearTimeout(timer);
    } else {
      setShowPopup(false);
      setShowBalloon(false);
    }
  }, [gameStatus]);

  if (!showPopup) return null;

  const isWin = gameStatus === 'won';
  const title = isWin ? '🎉 Victory!' : '💀 Game Over!';
  const message = isWin 
    ? 'You saved the kingdom! The King is safe!' 
    : 'The ghosts got you! Better luck next time!';
  const bgColor = isWin ? 'from-green-500 to-emerald-600' : 'from-red-500 to-rose-600';
  const borderColor = isWin ? 'border-green-400' : 'border-red-400';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {/* Balloon burst animation */}
      {showBalloon && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 animate-bounce">
            <div className="text-6xl balloon-burst">🎈</div>
          </div>
          <div className="absolute top-1/3 right-1/4 animate-bounce delay-300">
            <div className="text-5xl balloon-burst">🎈</div>
          </div>
          <div className="absolute bottom-1/3 left-1/3 animate-bounce delay-700">
            <div className="text-4xl balloon-burst">🎈</div>
          </div>
          <div className="absolute bottom-1/4 right-1/3 animate-bounce delay-1000">
            <div className="text-5xl balloon-burst">🎈</div>
          </div>
          <div className="absolute top-1/2 left-1/2 animate-bounce delay-500">
            <div className="text-3xl balloon-burst">🎈</div>
          </div>
        </div>
      )}

      {/* Popup content */}
      <div className={`
        bg-gradient-to-r ${bgColor} 
        border-2 ${borderColor}
        rounded-2xl p-8 shadow-2xl 
        transform transition-all duration-500 ease-out
        ${showPopup ? 'scale-100 opacity-100 popup-enter' : 'scale-0 opacity-0'}
        max-w-md w-full mx-4
      `}>
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            {title}
          </h2>
          
          <p className="text-xl text-white mb-6">
            {message}
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={onRestart}
              className="bg-white text-gray-800 font-bold py-3 px-6 rounded-full hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
            >
              🔄 Play Again
            </button>
            
            <button
              onClick={onClose}
              className="bg-gray-600 text-white font-bold py-2 px-4 rounded-full hover:bg-gray-700 transition-colors duration-200"
            >
              ✖️ Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
