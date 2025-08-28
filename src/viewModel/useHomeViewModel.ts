import { useEffect, useState } from 'react';
import { runOnJS } from 'react-native-worklets';

const useHomeViewModel = () => {
  const [color, setColor] = useState('black');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCounter(c => c + 1), 500);
    return () => clearInterval(id);
  }, []);

  function heavyTask(
    limit: number,
    step: number,
    onProgress: (progress: number) => void,
  ) {
    'worklet';

    let sum = 0;
    for (let i = 0; i < limit; i++) {
      sum += Math.sqrt(i * Math.random());

      // Every "step" iterations, report progress
      if (i % step === 0) {
        runOnJS(onProgress)(i / limit);
      }
    }

    return sum;
  }

  const handleRun = async () => {
    setProgress(0);
    setResult(null);

    // Run heavy task using Reanimated worklet (takes ~60 seconds)
    const sum = heavyTask(50_000_000, 500_000, value => {
      setProgress(value);
    });

    // Set final result
    setResult(sum);
  };

  return {
    color,
    setColor,
    progress,
    result,
    counter,
    handleRun,
  };
};

export default useHomeViewModel;
