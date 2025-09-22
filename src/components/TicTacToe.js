import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SoundUtils from '../utils/SoundUtils';
import Square from './Square';

const TicTacToe = () => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing', 'won', 'draw'
  const [winningLine, setWinningLine] = useState(null); // Store the winning combination

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const handleClick = (i) => {
    if (squares[i] || gameStatus !== 'playing') {
      return;
    }

    const newSquares = squares.slice();
    newSquares[i] = isXNext ? 'X' : 'O';
    setSquares(newSquares);
    setIsXNext(!isXNext);

    const winnerResult = calculateWinner(newSquares);
    if (winnerResult) {
      setGameStatus('won');
      setWinningLine(winnerResult.line);
      SoundUtils.playWinSound(); // Play win sound
    } else if (newSquares.every(square => square !== null)) {
      setGameStatus('draw');
      SoundUtils.playDrawSound(); // Play draw sound
    }
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    setGameStatus('playing');
    setWinningLine(null);
    SoundUtils.playNewGameSound(); // Play new game sound
  };

  const getStatusMessage = () => {
    if (gameStatus === 'won') {
      const winnerResult = calculateWinner(squares);
      return `Player ${winnerResult.winner} Wins! 🎉`;
    } else if (gameStatus === 'draw') {
      return "It's a Draw! 🤝";
    } else {
      return `Next Player: ${isXNext ? 'X' : 'O'}`;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tic Tac Toe</Text>
      <Text style={styles.status}>{getStatusMessage()}</Text>
      
      <View style={styles.board}>
        <View style={styles.row}>
          <Square value={squares[0]} onPress={() => handleClick(0)} isWinning={winningLine && winningLine.includes(0)} />
          <Square value={squares[1]} onPress={() => handleClick(1)} isWinning={winningLine && winningLine.includes(1)} />
          <Square value={squares[2]} onPress={() => handleClick(2)} isWinning={winningLine && winningLine.includes(2)} />
        </View>
        <View style={styles.row}>
          <Square value={squares[3]} onPress={() => handleClick(3)} isWinning={winningLine && winningLine.includes(3)} />
          <Square value={squares[4]} onPress={() => handleClick(4)} isWinning={winningLine && winningLine.includes(4)} />
          <Square value={squares[5]} onPress={() => handleClick(5)} isWinning={winningLine && winningLine.includes(5)} />
        </View>
        <View style={styles.row}>
          <Square value={squares[6]} onPress={() => handleClick(6)} isWinning={winningLine && winningLine.includes(6)} />
          <Square value={squares[7]} onPress={() => handleClick(7)} isWinning={winningLine && winningLine.includes(7)} />
          <Square value={squares[8]} onPress={() => handleClick(8)} isWinning={winningLine && winningLine.includes(8)} />
        </View>
      </View>
      
      <TouchableOpacity style={styles.resetButton} onPress={resetGame}>
        <Text style={styles.resetButtonText}>New Game</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  status: {
    fontSize: 20,
    fontWeight: '600',
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  board: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resetButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TicTacToe;
