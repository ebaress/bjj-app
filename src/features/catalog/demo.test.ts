import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('datos locales de demostración', () => {
  it('no crea cliente Supabase y permite buscar, paginar y consultar fichas', async () => {
    vi.stubEnv('VITE_DEMO_MODE', 'true');
    vi.stubEnv('VITE_SUPABASE_URL', 'https://example.com');
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', 'example-public-key');
    vi.resetModules();
    const { supabase } = await import('../../services/supabase');
    const { getPosition, listPositions, safeImageUrl } = await import('./positions');
    expect(supabase).toBeNull();
    const first = await listPositions('', 0);
    const second = await listPositions('', 1);
    expect(first.positions).toHaveLength(10);
    expect(second.positions).toHaveLength(2);
    expect(first.total).toBe(12);
    expect((await listPositions('GUARDIA', 0)).total).toBe(5);
    expect(await getPosition(1)).toMatchObject({ name_es: 'Guardia cerrada' });
    expect(await getPosition(999)).toBeNull();
    expect(safeImageUrl(first.positions[0].image)).toBeTruthy();
    expect(safeImageUrl('javascript:alert(1)')).toBeNull();
  });

  it('no activa la demo cuando falta la configuración real', async () => {
    vi.stubEnv('VITE_DEMO_MODE', '');
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_PUBLISHABLE_KEY', '');
    vi.resetModules();
    const { listPositions } = await import('./positions');
    await expect(listPositions('', 0)).rejects.toThrow('Supabase no está configurado.');
  });
});
