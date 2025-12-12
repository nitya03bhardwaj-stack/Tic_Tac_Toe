import { Text, StyleSheet, View, SafeAreaView, FlatList, Pressable } from 'react-native';
import Snackbar from 'react-native-snackbar';
import Icons from './component/icons';
import { JSX, useState } from 'react';
import Strike from './component/strike';

type WinPatternType =
  | ''
  | 'row0'
  | 'row1'
  | 'row2'
  | 'col0'
  | 'col1'
  | 'col2'
  | 'diagL'
  | 'diagR';

function App(): JSX.Element {
  const [IsCross, SetIsCross] = useState<boolean>(false);
  const [gameW, SetgameW] = useState<string>('');
  const [GameState, SetGamestate] = useState(new Array(9).fill('empty', 0, 9));
  const [WinPattern, setWinPattern] = useState<WinPatternType>('');

  const Reload = () => {
    SetIsCross(false);
    SetgameW('');
    SetGamestate(new Array(9).fill('empty', 0, 9));
    setWinPattern('');
  };

  const winner = () => {
    if (GameState[0] === GameState[1] && GameState[0] === GameState[2] && GameState[0] !== 'empty') {
      SetgameW(`${GameState[0]} Won the game! 🥳`);
      setWinPattern('row0');
    } else if (GameState[3] === GameState[4] && GameState[3] === GameState[5] && GameState[3] !== 'empty') {
      SetgameW(`${GameState[3]} Won the game! 🥳`);
      setWinPattern('row1');
    } else if (GameState[6] === GameState[7] && GameState[6] === GameState[8] && GameState[6] !== 'empty') {
      SetgameW(`${GameState[6]} Won the game! 🥳`);
      setWinPattern('row2');
    } else if (GameState[0] === GameState[3] && GameState[0] === GameState[6] && GameState[0] !== 'empty') {
      SetgameW(`${GameState[0]} Won the game! 🥳`);
      setWinPattern('col0');
    } else if (GameState[1] === GameState[4] && GameState[1] === GameState[7] && GameState[1] !== 'empty') {
      SetgameW(`${GameState[1]} Won the game! 🥳`);
      setWinPattern('col1');
    } else if (GameState[2] === GameState[5] && GameState[2] === GameState[8] && GameState[2] !== 'empty') {
      SetgameW(`${GameState[2]} Won the game! 🥳`);
      setWinPattern('col2');
    } else if (GameState[0] === GameState[4] && GameState[0] === GameState[8] && GameState[0] !== 'empty') {
      SetgameW(`${GameState[0]} Won the game! 🥳`);
      setWinPattern('diagL');
    } else if (GameState[2] === GameState[4] && GameState[2] === GameState[6] && GameState[2] !== 'empty') {
      SetgameW(`${GameState[2]} Won the game! 🥳`);
      setWinPattern('diagR');
    }
  };

  const onChangeItem = (ItemNum: number) => {
    if (gameW) {
      return Snackbar.show({
        text: gameW,
        backgroundColor: '#00C853',
        textColor: '#FFFFFF',
      });
    }

    if (GameState[ItemNum] === 'empty') {
      GameState[ItemNum] = IsCross ? 'cross' : 'circle';
      SetIsCross(!IsCross);
    } else {
      return Snackbar.show({
        text: 'Oops! position is already filled 😬',
        backgroundColor: '#D32F2F',
        textColor: '#ffffff',
      });
    }

    winner();
  };

 

  return (
    <SafeAreaView style={styles.container}>
      {gameW ? (
        <View style={[styles.playerInfo, styles.winnerInfo]}>
          <Text style={styles.winnerTxt}>{gameW}</Text>
        </View>
      ) : (
        <View style={[styles.playerInfo, IsCross ? styles.playerX : styles.playerO]}>
          <Text style={styles.gameTurnTxt}>Player {IsCross ? 'X' : 'O'}'s Turn</Text>
        </View>
      )}

      <View style={styles.box}>
        <FlatList
          numColumns={3}
          data={GameState}
          style={styles.grid}
          renderItem={({ item, index }) => (
            <Pressable key={index} style={styles.card} onPress={() => onChangeItem(index)}>
              <Icons name={item} />
            </Pressable>
          )}
        />

    <Strike pattern={WinPattern}
    cardSize={100}  
    margin={4}     
    gridSize={3}   />
   
      </View>

      <Pressable style={styles.gameBtn} onPress={Reload}>
        <Text style={styles.gameBtnText}>{gameW ? 'Start New Game' : 'Reload The Game'}</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6', 
    paddingTop: 20,
  },

  playerInfo: {
    height: 60,
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  gameTurnTxt: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
  },
  playerX: {
    backgroundColor: '#FDE2E4', 
  },
  playerO: {
    backgroundColor: '#D1FAE5', 
  },

  grid: {
    margin: 12,
  },
  card: {
    height: 100,
    width: 100,
    margin: 4,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  winnerInfo: {
    backgroundColor: '#FEF9C3',
    borderRadius: 12,
    paddingVertical: 10,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  winnerTxt: {
    fontSize: 22,
    fontWeight: '700',
    color: '#78350F',
    textAlign: 'center',
    textTransform: 'capitalize',
  },

  gameBtn: {
    marginTop: 24,
    marginHorizontal: 60,
    paddingVertical: 14,
    borderRadius: 30,
    backgroundColor: '#6366F1', 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  gameBtnText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

 box: {
margin:25,
}

});

export default App;
