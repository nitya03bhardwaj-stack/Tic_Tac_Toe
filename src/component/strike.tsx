import React from 'react';
import { View, StyleSheet } from 'react-native';

type StrikeProps = {
  pattern: '' | 'row0' | 'row1' | 'row2' | 'col0' | 'col1' | 'col2' | 'diagL' | 'diagR';
  cardSize?: number;
  margin?: number;
  gridSize?: number;
  lineThickness?: number;
  lineColor?: string;
};

const Strike: React.FC<StrikeProps> = ({
  pattern,
  cardSize = 100,
  margin = 4,
  gridSize = 3,
  lineThickness = 6,
  lineColor = '#afa9e9ff',
}) => {
  if (!pattern) return null;

  const totalGridSize = gridSize * cardSize + margin * 2 * gridSize;

  const getPosition = () => {
    switch (pattern) {
      case 'row0':
        return { top: cardSize / 2 + margin, left: 0, width: totalGridSize, height: lineThickness };
      case 'row1':
        return { top: cardSize * 1.5 + margin * 3, left: 0, width: totalGridSize, height: lineThickness };
      case 'row2':
        return { top: cardSize * 2.5 + margin * 5, left: 0, width: totalGridSize, height: lineThickness };
      case 'col0':
        return { left: cardSize / 2 + margin, top: 0, width: lineThickness, height: totalGridSize };
      case 'col1':
        return { left: cardSize * 1.5 + margin * 3, top: 0, width: lineThickness, height: totalGridSize };
      case 'col2':
        return { left: cardSize * 2.5 + margin * 5, top: 0, width: lineThickness, height: totalGridSize };
      case 'diagL': {
        const diagLength = Math.sqrt(2 * Math.pow(totalGridSize, 2));
        return {
          width: diagLength,
          height: lineThickness,
          top: totalGridSize / 2 - lineThickness / 2,
          left: totalGridSize / 2 - diagLength / 2,
          transform: [{ rotate: '45deg' }],
        };
      }
      case 'diagR': {
        const diagLength = Math.sqrt(2 * Math.pow(totalGridSize, 2));
        return {
          width: diagLength,
          height: lineThickness,
          top: totalGridSize / 2 - lineThickness / 2,
          left: totalGridSize / 2 - diagLength / 2,
          transform: [{ rotate: '-45deg' }],
        };
      }
      default:
        return {};
    }
  };

  return (
    <View
      style={[
        styles.line,
        getPosition(),
        { backgroundColor: lineColor, borderRadius: lineThickness / 2 },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  line: {
    position: 'absolute',
  },
});

export default Strike;