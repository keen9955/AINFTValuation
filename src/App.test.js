// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AINFTValuation title', () => {
    render(<App />);
    const titleElement = screen.getByText(/AINFTValuation/i);
    expect(titleElement).toBeInTheDocument();
});
