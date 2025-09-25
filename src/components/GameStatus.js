'use client';

export default function GameStatus({ gameState, gameStarted, onStartGame, onStopGame }) {
  const { gameStatus, level, score, ghosts } = gameState;

  const getStatusMessage = () => {
    switch (gameStatus) {
      case 'won':
        return {
          message: '🎉 Victory! You saved the kingdom!',
          color: 'text-green-400',
          bgColor: 'bg-green-500/20'
        };
      case 'lost':
        return {
          message: '💀 Game Over! The ghosts got you!',
          color: 'text-red-400',
          bgColor: 'bg-red-500/20'
        };
      default:
        return {
          message: '🎮 Game in Progress',
          color: 'text-blue-400',
          bgColor: 'bg-blue-500/20'
        };
    }
  };

  const status = getStatusMessage();

  return (
    <div className="text-center mb-6">
      {/* Game Status */}
      <div className={`inline-block px-6 py-3 rounded-full ${status.bgColor} border border-white/20 mb-4`}>
        <h2 className={`text-2xl font-bold ${status.color}`}>
          {status.message}
        </h2>
      </div>

      {/* Game Stats */}
      {gameStarted && (
        <div className="flex justify-center gap-8 mb-4">
          <div className="bg-white/10 rounded-lg px-4 py-2 border border-white/20">
            <div className="text-sm text-blue-200">Level</div>
            <div className="text-xl font-bold text-white">{level}</div>
          </div>
          <div className="bg-white/10 rounded-lg px-4 py-2 border border-white/20">
            <div className="text-sm text-blue-200">Score</div>
            <div className="text-xl font-bold text-yellow-400">{score}</div>
          </div>
          <div className="bg-white/10 rounded-lg px-4 py-2 border border-white/20">
            <div className="text-sm text-blue-200">Ghosts Left</div>
            <div className="text-xl font-bold text-red-400">{ghosts.length}</div>
          </div>
        </div>
      )}

      {/* Start Game Button */}
      {!gameStarted && (
        <button
          onClick={onStartGame}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold py-4 px-8 rounded-full text-xl shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          🚀 Start Adventure
        </button>
      )}

      {/* Stop Game Button */}
      {gameStarted && gameStatus === 'playing' && (
        <button
          onClick={onStopGame}
          className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-2 px-4 rounded-full text-sm shadow-lg transform hover:scale-105 transition-all duration-200 mt-2"
        >
          ⏹️ Stop Game
        </button>
      )}


      {/* Game Instructions */}
      {gameStarted && gameStatus === 'playing' && (
        <div className="mt-4 text-sm text-blue-200">
          <p>🎯 Click on green cells to move King one step at a time!</p>
          <p>⚔️ Use Space to defeat all ghosts when you have the stick!</p>
          <p>👻 Ghosts will chase you - be quick!</p>
        </div>
      )}
    </div>
  );
}
