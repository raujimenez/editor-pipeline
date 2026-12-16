import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the work-in-progress notice', () => {
  render(<App />);
  expect(screen.getByText(/work in progress/i)).toBeInTheDocument();
});
