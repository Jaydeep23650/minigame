'use client';

export default function GameControls({ onKillGhosts, gameStatus }) {
  if (gameStatus !== 'playing') return null;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Magic Stick Action */}
      <div className="bg-white/10 rounded-lg p-4 border border-white/20">
        <h3 className="text-white font-semibold mb-3 text-center">Magic Stick</h3>
        <button
          onClick={onKillGhosts}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-200 transform hover:scale-105 shadow-lg"
        >
          🪄 Use Magic Stick
        </button>
        <p className="text-xs text-blue-200 mt-2 text-center">
          Only works when you have the stick!
        </p>
      </div>

      {/* Controls Info */}
      <div className="text-center text-sm text-blue-200">
        <p className="mb-1">🖱️ Controls:</p>
        <p>Click on grid cells to move King • Space to use Magic Stick</p>
      </div>
    </div>
  );
}
