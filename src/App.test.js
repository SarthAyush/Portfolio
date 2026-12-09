import { render, screen } from '@testing-library/react';
import App from './App';

test('the portfolio links its introduction to the featured work', () => {
  render(<App />);
  const work = screen.getByRole('link', { name: /Explore my work/ });
  expect(document.querySelector(work.hash)).toContainElement(screen.getByText('Retail store expansion'));
});
