import { BadRequestException } from '@nestjs/common';
import { EntriesController } from './entries.controller';

const validBody = {
  type: 'INCOME',
  amount: 1000,
  date: '2027-01-05',
  category: 'Salário',
  classification: 'FIXED',
};

describe('EntriesController', () => {
  it('valida e repassa criação ao service', async () => {
    const service = { create: jest.fn().mockResolvedValue({ id: 'x' }) };
    const controller = new EntriesController(service as never);
    await controller.create(validBody);
    expect(service.create).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'INCOME',
        amount: 1000,
        category: 'Salário',
        description: null,
      }),
    );
  });

  it('rejeita amount negativo, data inválida e enum desconhecido', () => {
    const controller = new EntriesController({} as never);
    expect(() => controller.create({ ...validBody, amount: -1 })).toThrow(
      BadRequestException,
    );
    expect(() => controller.create({ ...validBody, date: '2027-02-30' })).toThrow(
      BadRequestException,
    );
    expect(() => controller.create({ ...validBody, type: 'OTHER' })).toThrow(
      BadRequestException,
    );
  });

  it('valida filtros de listagem', async () => {
    const service = { list: jest.fn().mockResolvedValue([]) };
    const controller = new EntriesController(service as never);
    await controller.list({ month: '2027-01', type: 'EXPENSE' });
    expect(service.list).toHaveBeenCalledWith({
      month: '2027-01',
      type: 'EXPENSE',
    });
    expect(() => controller.list({ month: '2027-13' })).toThrow(
      BadRequestException,
    );
  });
});
