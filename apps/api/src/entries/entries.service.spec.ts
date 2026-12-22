import { NotFoundException } from '@nestjs/common';
import { EntryClassification, EntryType, Prisma } from '@prisma/client';
import { EntriesService } from './entries.service';
import { EntryInput } from './entries.validation';

const entry = {
  id: '11111111-1111-4111-8111-111111111111',
  type: EntryType.EXPENSE,
  amount: new Prisma.Decimal('123.45'),
  date: new Date('2027-01-10T00:00:00.000Z'),
  category: 'Mercado',
  classification: EntryClassification.VARIABLE,
  description: 'Compra do mês',
  createdAt: new Date('2027-01-10T12:00:00.000Z'),
  updatedAt: new Date('2027-01-10T12:00:00.000Z'),
};

const input: EntryInput = {
  type: EntryType.EXPENSE,
  amount: 123.45,
  date: new Date('2027-01-10T00:00:00.000Z'),
  category: 'Mercado',
  classification: EntryClassification.VARIABLE,
  description: 'Compra do mês',
};

function makeService() {
  const prisma = {
    financialEntry: {
      create: jest.fn().mockResolvedValue(entry),
      findMany: jest.fn().mockResolvedValue([entry]),
      findUnique: jest.fn().mockResolvedValue({ id: entry.id }),
      update: jest.fn().mockResolvedValue(entry),
      delete: jest.fn().mockResolvedValue(entry),
    },
  };
  return { prisma, service: new EntriesService(prisma as never) };
}

describe('EntriesService', () => {
  it('cria lançamento e serializa amount/data', async () => {
    const { prisma, service } = makeService();
    await expect(service.create(input)).resolves.toMatchObject({
      amount: '123.45',
      date: '2027-01-10',
    });
    expect(prisma.financialEntry.create).toHaveBeenCalledWith({ data: input });
  });

  it('lista filtrando por mês, tipo e classificação', async () => {
    const { prisma, service } = makeService();
    await service.list({
      month: '2027-01',
      type: EntryType.EXPENSE,
      classification: EntryClassification.VARIABLE,
    });
    expect(prisma.financialEntry.findMany).toHaveBeenCalledWith({
      where: {
        date: {
          gte: new Date('2027-01-01T00:00:00.000Z'),
          lt: new Date('2027-02-01T00:00:00.000Z'),
        },
        type: EntryType.EXPENSE,
        classification: EntryClassification.VARIABLE,
      },
      orderBy: [{ date: 'asc' }, { createdAt: 'asc' }],
    });
  });

  it('edita lançamento existente', async () => {
    const { prisma, service } = makeService();
    await service.update(entry.id, input);
    expect(prisma.financialEntry.update).toHaveBeenCalledWith({
      where: { id: entry.id },
      data: input,
    });
  });

  it('exclui lançamento existente', async () => {
    const { prisma, service } = makeService();
    await service.remove(entry.id);
    expect(prisma.financialEntry.delete).toHaveBeenCalledWith({
      where: { id: entry.id },
    });
  });

  it('lança NotFound ao editar/excluir inexistente', async () => {
    const { prisma, service } = makeService();
    prisma.financialEntry.findUnique.mockResolvedValue(null);
    await expect(service.update(entry.id, input)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    await expect(service.remove(entry.id)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
