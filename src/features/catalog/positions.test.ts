import { describe, expect, it } from 'vitest';
import { safeHttpsUrl, validPositionId } from './positions';

describe('validación del catálogo', () => {
  it('solo acepta identificadores enteros positivos seguros', () => {
    expect(validPositionId('12')).toBe(12);
    for (const id of [undefined, '', '-1', '1.2', '1x', '0', '9007199254740992']) {
      expect(validPositionId(id)).toBeNull();
    }
  });

  it('solo permite enlaces HTTPS válidos', () => {
    expect(safeHttpsUrl('https://example.com/image.png')).toBe('https://example.com/image.png');
    for (const url of [null, '', 'javascript:alert(1)', 'http://example.com', 'invalid']) {
      expect(safeHttpsUrl(url)).toBeNull();
    }
  });
});
