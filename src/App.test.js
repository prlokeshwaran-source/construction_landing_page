import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the ApexStruct landing page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /we build spaces that stand the test of time/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'ApexStruct' })).toBeInTheDocument();
});
