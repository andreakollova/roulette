import { useState, useRef, useCallback, useEffect } from 'react';

export function useTimer(initialSeconds: number = 60) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clear;
  }, [clear]);

  const start = useCallback(() => {
    clear();
    setIsRunning(true);
    setIsFinished(false);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clear();
          setIsRunning(false);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clear]);

  const pause = useCallback(() => {
    clear();
    setIsRunning(false);
  }, [clear]);

  const resume = useCallback(() => {
    if (seconds > 0 && !isRunning) {
      start();
    }
  }, [seconds, isRunning, start]);

  const reset = useCallback((newSeconds?: number) => {
    clear();
    setSeconds(newSeconds ?? initialSeconds);
    setIsRunning(false);
    setIsFinished(false);
  }, [clear, initialSeconds]);

  const progress = 1 - seconds / initialSeconds;

  return { seconds, isRunning, isFinished, progress, start, pause, resume, reset };
}
