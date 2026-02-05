import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from '../components/ui/Button';

test('renders button', () => {
    render(<Button>Click me</Button>);
    const linkElement = screen.getByText(/Click me/i);
    expect(linkElement).toBeInTheDocument();
});
