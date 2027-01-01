import { describe, expect, it } from 'vitest';
import { buildOrder, maskCpf } from '@/components/store/order';

describe('pedido', () => {
 it('nunca guarda o CPF completo', () => {
  expect(maskCpf('123.456.789-09')).toBe('***.456.789-**');
  expect(JSON.stringify(buildOrder({ cpf: '12345678909' }, [], 'pix'))).not.toContain('12345678909');
 });
});
