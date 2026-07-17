import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the user details heading', () => {
  render(<App />);
  expect(screen.getByText(/User Details/i)).toBeInTheDocument();
});
