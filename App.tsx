import { useState } from "react";
import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { GameContext, useGameContext } from "./src/context/GameContext";
import { useDarkMode } from "./src/hooks/useDarkMode";
import { useGame } from "./src/hooks/useGame";
import { DifficultyScreen, GameScreen } from "./src/screens";

export default function App() {
  const game = useGame();
  const { isDark, toggle, loaded: darkLoaded } = useDarkMode();
  const [screen, setScreen] = useState<"difficulty" | "game">("difficulty");

  const contextValue = {
    ...game,
    isDark,
    toggleDarkMode: toggle,
  };

  if (!darkLoaded || game.isLoading) {
    return (
      <View className="flex-1 bg-gray-50 dark:bg-gray-950 items-center justify-center" />
    );
  }

  return (
    <GameContext.Provider value={contextValue}>
      <View className={`flex-1 ${isDark ? "dark" : ""}`}>
        {screen === "difficulty" ? (
          <DifficultyStack
            onStartGame={() => setScreen("game")}
            onContinueGame={() => {
              game.continueGame();
              setScreen("game");
            }}
          />
        ) : (
          <GameStack
            onBack={() => setScreen("difficulty")}
            onNewGame={() => setScreen("difficulty")}
          />
        )}
        <StatusBar style={isDark ? "light" : "dark"} />
      </View>
    </GameContext.Provider>
  );
}

function DifficultyStack({
  onStartGame,
  onContinueGame,
}: {
  onStartGame: (difficulty: any) => void;
  onContinueGame: () => void;
}) {
  const { hasSavedGame, savedGameDifficulty, savedGameTime, startNewGame } =
    useGameContext();

  return (
    <DifficultyScreen
      onSelectDifficulty={(d) => {
        startNewGame(d);
        onStartGame(d);
      }}
      hasSavedGame={hasSavedGame}
      savedGameDifficulty={savedGameDifficulty}
      savedGameTime={savedGameTime}
      onContinueGame={onContinueGame}
    />
  );
}

function GameStack({
  onBack,
  onNewGame,
}: {
  onBack: () => void;
  onNewGame: () => void;
}) {
  const {
    board,
    selectedCell,
    mistakes,
    isComplete,
    difficulty,
    elapsedSeconds,
    isDark,
    selectCell,
    enterNumber,
    eraseCell,
    resetPuzzle,
    startNewGame,
    toggleDarkMode,
  } = useGameContext();

  return (
    <GameScreen
      board={board}
      selectedCell={selectedCell}
      mistakes={mistakes}
      isComplete={isComplete}
      difficulty={difficulty}
      elapsedSeconds={elapsedSeconds}
      isDark={isDark}
      onCellPress={selectCell}
      onNumberPress={enterNumber}
      onErase={eraseCell}
      onReset={resetPuzzle}
      onNewGame={onNewGame}
      onPlayAgain={() => difficulty && startNewGame(difficulty)}
      onBack={onBack}
      onToggleDarkMode={toggleDarkMode}
    />
  );
}
