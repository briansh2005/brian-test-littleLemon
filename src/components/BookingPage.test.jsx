import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import BookingPage from './BookingPage';

describe('BookingPage Validation Handling', () => {

  test('renders the form inputs and submit button correctly', () => {
    render(<BookingPage />);

    expect(screen.getByLabelText(/choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /confirm reservation/i })).toBeInTheDocument();
  });

  test('displays an error message when selecting a date in the past', () => {
    render(<BookingPage />);

    const dateInput = screen.getByLabelText(/choose date/i);
    const submitButton = screen.getByRole('button', { name: /confirm reservation/i });

    // Simulate choosing yesterday's date
    fireEvent.change(dateInput, { target: { value: '2020-01-01' } });
    fireEvent.click(submitButton);

    // Assert that the explicit validation error shows up in the DOM
    const dateErrorMessage = screen.getByText(/you cannot pick a date in the past!/i);
    expect(dateErrorMessage).toBeInTheDocument();
  });

  test('displays an error message when guests exceed the limit of 10', () => {
    render(<BookingPage />);

    const guestInput = screen.getByLabelText(/number of guests/i);
    const submitButton = screen.getByRole('button', { name: /confirm reservation/i });

    // Simulate inputting 12 guests
    fireEvent.change(guestInput, { target: { value: '12' } });
    fireEvent.click(submitButton);

    // Assert that the guest limit warning text blocks rendering
    const guestErrorMessage = screen.getByText(/please contact the restaurant directly/i);
    expect(guestErrorMessage).toBeInTheDocument();
  });

  test('successfully fires browser alert when valid data is processed', () => {
    // Mock the window.alert system to spy on execution
    window.alert = jest.fn();

    render(<BookingPage />);

    const dateInput = screen.getByLabelText(/choose date/i);
    const submitButton = screen.getByRole('button', { name: /confirm reservation/i });

    // Enter a valid future date
    fireEvent.change(dateInput, { target: { value: '2028-12-25' } });
    fireEvent.click(submitButton);

    // The alert window should have been fired since data passed parameters cleanly
    expect(window.alert).toHaveBeenCalled();
  });
});