import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import React from 'react';
import KynCard from './KynCard';
import { HomeService } from '../../lib/services/HomeService';

describe('KynCard', () => {
  const card = HomeService.getCard();

  it('renders brand, masked number, holder and expiry', () => {
    render(<KynCard card={card} variant="solid" />);
    expect(screen.getByText('Kyn Card')).toBeInTheDocument();
    expect(screen.getByText('STEVEN LUNA')).toBeInTheDocument();
    expect(screen.getByText('12/29')).toBeInTheDocument();
  });

  it('shows a masked number ending in 4827', () => {
    render(<KynCard card={card} variant="solid" />);
    const number = screen.getByText(/4827$/);
    expect(number.textContent).toContain('••••');
  });

  it('applies different background classes per variant', () => {
    const { container: solid } = render(
      <KynCard card={card} variant="solid" />,
    );
    const { container: translucent } = render(
      <KynCard card={card} variant="translucent" />,
    );
    expect(solid.firstChild).toHaveClass('from-brand-gradientStart');
    expect(translucent.firstChild).toHaveClass('border-white/35');
  });
});
