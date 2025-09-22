import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const Square = ({ value, onPress, isWinning }) => {
  return (
    <TouchableOpacity style={[styles.square, isWinning && styles.winningSquare]} onPress={onPress}>
      <Text style={[styles.squareText, isWinning && styles.winningText]}>{value}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  square: {
    width: 80,
    height: 80,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
  },
  squareText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333',
  },
  winningSquare: {
    backgroundColor: '#4CAF50',
    borderColor: '#2E7D32',
    borderWidth: 3,
    shadowColor: '#4CAF50',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  winningText: {
    color: '#fff',
    fontSize: 40,
    fontWeight: '900',
  },
});

export default Square;
