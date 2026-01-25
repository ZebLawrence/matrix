import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders without crashing', () => {
    render(<App />);
  });

  test('renders menu button', () => {
    render(<App />);
    const menuButton = screen.getByText(/menu/i);
    expect(menuButton).toBeInTheDocument();
  });
});
