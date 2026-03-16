import { useState, useEffect, useCallback } from 'react';
import { CounterState } from '../types/index';
import { saveCounterState, loadCounterState } from '../utils/storage';

interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounter = (): UseCounterReturn => {
  const [state, setState] = useState<CounterState>(() => loadCounterState());

  useEffect(() => {
    saveCounterState(state);
  }, [state]);

  const increment = useCallback((): void => {
    setState(prevState => ({ count: prevState.count + 1 }));
  }, []);

  const decrement = useCallback((): void => {
    setState(prevState => ({ count: prevState.count - 1 }));
  }, []);

  const reset = useCallback((): void => {
    setState({ count: 0 });
  }, []);

  return {
    count: state.count,
    increment,
    decrement,
    reset
  };
};