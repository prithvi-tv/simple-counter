import { CounterControlsProps } from '../types/index';
import { Button } from './Button';

export const CounterControls = ({ onIncrement, onDecrement, onReset }: CounterControlsProps): JSX.Element => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Button
        label="Decrement"
        onClick={onDecrement}
        variant="secondary"
        ariaLabel="Decrease counter by one"
      />
      <Button
        label="Reset"
        onClick={onReset}
        variant="danger"
        ariaLabel="Reset counter to zero"
      />
      <Button
        label="Increment"
        onClick={onIncrement}
        variant="primary"
        ariaLabel="Increase counter by one"
      />
    </div>
  );
};