import { CounterDisplay } from '../components/CounterDisplay';
import { CounterControls } from '../components/CounterControls';
import { useCounter } from '../hooks/useCounter';

export const CounterPage = (): JSX.Element => {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple Counter</h1>
          <p className="text-lg text-gray-600">A minimalist counter application</p>
        </div>
        
        <div className="space-y-8">
          <CounterDisplay count={count} />
          <CounterControls 
            onIncrement={increment}
            onDecrement={decrement}
            onReset={reset}
          />
        </div>
      </div>
    </div>
  );
};