import { CounterDisplayProps } from '../types/index';

export const CounterDisplay = ({ count }: CounterDisplayProps): JSX.Element => {
  return (
    <div className="flex items-center justify-center p-8 bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Current Count</h2>
        <div className="text-8xl font-bold text-blue-600 tabular-nums">
          {count}
        </div>
      </div>
    </div>
  );
};