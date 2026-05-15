import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the user management dashboard', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /manage users/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /create user/i })).toBeInTheDocument();
  expect(screen.getByText(/aarav sharma/i)).toBeInTheDocument();
});

test('creates a new user', async () => {
  render(<App />);

  await userEvent.type(screen.getByLabelText(/full name/i), 'Priya Nair');
  await userEvent.type(screen.getByLabelText(/email address/i), 'priya@example.com');
  await userEvent.click(screen.getByRole('button', { name: /create user/i }));

  expect(screen.getByText(/priya nair/i)).toBeInTheDocument();
  expect(screen.getByText(/priya@example.com/i)).toBeInTheDocument();
});
