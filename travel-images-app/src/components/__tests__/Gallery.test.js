import React from 'react';
import { render, screen } from '@testing-library/react';
import Gallery from '../Gallery';
import { travelImages } from '../../data/travelImages';

jest.mock('../../data/travelImages', () => ({
  travelImages: [
    { id: 1, image: 'img1.jpg', place: 'Paris', stamp: 'stamp1.png' },
    { id: 2, image: 'img2.jpg', place: 'Rome', stamp: 'stamp2.png' },
    { id: 3, image: 'img3.jpg', place: 'Tokyo', stamp: 'stamp3.png' },
    { id: 4, image: 'img4.jpg', place: 'NYC', stamp: 'stamp4.png' },
  ],
}));

describe('Gallery', () => {
  it('renders the gallery with 4 images', () => {
    render(<Gallery />);
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(4);
  });

  it('shows message if fewer than 4 images', () => {
    jest.mock('../../data/travelImages', () => ({ travelImages: [] }));
    render(<Gallery />);
    expect(screen.getByText(/more images are needed/i)).toBeInTheDocument();
  });
});
