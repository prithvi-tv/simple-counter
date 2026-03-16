import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CounterPage } from './pages/CounterPage';

export const App = (): JSX.Element => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CounterPage />} />
      </Routes>
    </Router>
  );
};