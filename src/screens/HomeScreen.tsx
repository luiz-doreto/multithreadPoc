import {
  ActivityIndicator,
  Button,
  Text,
  View,
  StyleSheet,
} from 'react-native';
import * as Progress from 'react-native-progress';
import useHomeViewModel from '../viewModel/useHomeViewModel';

const HomeScreen = () => {
  const { color, setColor, progress, counter, result, handleRun } =
    useHomeViewModel();

  return (
    <View style={styles.container}>
      <Button title="Run heavy task" onPress={handleRun} />

      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={progress}
          width={250}
          height={20}
          color="#4CAF50"
        />
        <Text style={styles.progressValue}>{Math.round(progress * 100)}%</Text>
      </View>

      <View style={styles.contentContainer}>
        <ActivityIndicator size="large" color="#2196F3" />

        <Text style={styles.counter}>Counter: {counter}</Text>

        <Button
          title="Toggle Color"
          onPress={() => setColor(c => (c === 'black' ? 'red' : 'black'))}
        />
        <Text style={[styles.button, { color }]}>{color.toUpperCase()}</Text>
      </View>

      {result !== null && (
        <Text style={styles.result}>Result: {Math.round(result)}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  progressContainer: {
    marginTop: 30,
  },
  progressValue: {
    marginTop: 10,
  },
  contentContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  counter: {
    marginTop: 10,
  },
  button: {
    marginTop: 10,
  },
  result: {
    marginTop: 20,
  },
});

export default HomeScreen;
