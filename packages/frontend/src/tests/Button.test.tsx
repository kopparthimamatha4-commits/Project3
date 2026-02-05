import React from 'react';
import { render, screen } from '@testing-library/react';
<<<<<<< HEAD
import '@testing-library/jest-dom';
=======
>>>>>>> origin/feature/all-ui-updates
import { Button } from '../components/ui/Button';

test('renders button', () => {
    render(<Button>Click me</Button>);
    const linkElement = screen.getByText(/Click me/i);
    expect(linkElement).toBeInTheDocument();
});
