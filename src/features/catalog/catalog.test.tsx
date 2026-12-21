// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PositionList } from './PositionList';
import { PositionDetail } from './PositionDetail';
import { getPosition, listPositions } from './positions';

vi.mock('./positions', async (importOriginal) => {
  const original = await importOriginal<typeof import('./positions')>();
  return { ...original, listPositions: vi.fn(), getPosition: vi.fn() };
});

beforeEach(() => {
  vi.resetAllMocks();
});
afterEach(cleanup);

describe('catálogo de posiciones', () => {
  it('reinicia la paginación cuando cambia el filtro', async () => {
    vi.mocked(listPositions).mockResolvedValue({ positions: [], total: 25 });
    render(<MemoryRouter><PositionList /></MemoryRouter>);
    await screen.findByText('Página 1 de 3');
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }));
    await screen.findByText('Página 2 de 3');
    fireEvent.change(screen.getByLabelText('Buscar por nombre en español'), { target: { value: 'guardia' } });
    await waitFor(() => expect(listPositions).toHaveBeenLastCalledWith('guardia', 0));
    expect(await screen.findByText('Página 1 de 3')).toBeTruthy();
  });

  it('muestra errores de consulta en vez de resultados vacíos', async () => {
    vi.mocked(listPositions).mockRejectedValue(new Error('network'));
    render(<MemoryRouter><PositionList /></MemoryRouter>);
    expect((await screen.findByRole('alert')).textContent).toContain('No se pudieron cargar');
    expect(screen.queryByText('No se encontraron posiciones.')).toBeNull();
  });

  it('no sustituye una posición inexistente por otra', async () => {
    vi.mocked(getPosition).mockResolvedValue(null);
    render(<MemoryRouter initialEntries={['/positions/42']}>
      <Routes><Route path="/positions/:id" element={<PositionDetail />} /></Routes>
    </MemoryRouter>);
    expect(await screen.findByText('No se encontró esta posición.')).toBeTruthy();
    expect(getPosition).toHaveBeenCalledWith(42);
  });
});
