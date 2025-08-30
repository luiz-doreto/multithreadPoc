import { useEffect, useState } from 'react';
import BackgroundRequestModule from '../../modules/background-request/src/BackgroundRequestModule';

import {
  createWorkletRuntime,
  runOnJS,
  runOnRuntime,
} from 'react-native-worklets';

const useHomeViewModel = () => {
  const [color, setColor] = useState('black');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCounter(c => c + 1), 500);
    return () => clearInterval(id);
  }, []);

  // const runtimeRef = useRef(createWorkletRuntime('myWorklet'));

  const handleRun = () => {
    BackgroundRequestModule.hello();
    // setProgress(0);
    // setResult(null);

    // const onProgress = (p: number) => setProgress(p);
    // const onDone = (sum: number) => setResult(sum);

    // (runOnRuntime as any)(
    //   runtimeRef.current,
    //   (
    //     limit: number,
    //     step: number,
    //     onProgressCb: (p: number) => void,
    //     onDoneCb: (s: number) => void,
    //   ) => {
    //     'worklet';
    //     let sum = 0;
    //     for (let i = 0; i < limit; i++) {
    //       sum += Math.sqrt(i * Math.random());
    //       if (i % step === 0) {
    //         runOnJS(onProgressCb)(i / limit);
    //       }
    //     }
    //     runOnJS(onDoneCb)(sum);
    //   },
    //   50_000_000,
    //   500_000,
    //   onProgress,
    //   onDone,
    // );
  };

  return { color, setColor, progress, result, counter, handleRun };
};

export default useHomeViewModel;
