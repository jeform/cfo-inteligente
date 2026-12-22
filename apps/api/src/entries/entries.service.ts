import { Injectable, NotFoundException } from '@nestjs/common';
import { FinancialEntry, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import {
  EntryFilters,
  EntryInput,
  monthRange,
} from './entries.validation';

export interface EntryResponse {
  id: string;
  type: FinancialEntry['type'];
  amount: string;
  date: string;
  category: string;
  classification: FinancialEntry['classification'];
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

function toResponse(entry: FinancialEntry): EntryResponse {
  return {
    id: entry.id,
    type: entry.type,
    amount: entry.amount.toFixed(2),
    date: entry.date.toISOString().slice(0, 10),
    category: entry.category,
    classification: entry.classification,
    description: entry.description,
    createdAt: entry.createdAt.toISOString(),
    updatedAt: entry.updatedAt.toISOString(),
  };
}

@Injectable()
export class EntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: EntryInput): Promise<EntryResponse> {
    const entry = await this.prisma.financialEntry.create({ data: input });
    return toResponse(entry);
  }

  async list(filters: EntryFilters): Promise<EntryResponse[]> {
    const where: Prisma.FinancialEntryWhereInput = {};
    if (filters.month) where.date = monthRange(filters.month);
    if (filters.type) where.type = filters.type;
    if (filters.classification) where.classification = filters.classification;
    const entries = await this.prisma.financialEntry.findMany({
      where,
      orderBy: [{ date: 'asc' }, { createdAt: 'asc' }],
    });
    return entries.map(toResponse);
  }

  async update(id: string, input: EntryInput): Promise<EntryResponse> {
    await this.ensureExists(id);
    const entry = await this.prisma.financialEntry.update({
      where: { id },
      data: input,
    });
    return toResponse(entry);
  }

  async remove(id: string): Promise<void> {
    await this.ensureExists(id);
    await this.prisma.financialEntry.delete({ where: { id } });
  }

  private async ensureExists(id: string): Promise<void> {
    const entry = await this.prisma.financialEntry.findUnique({
      where: { id },
      select: { id: true },
    });
    if (!entry) throw new NotFoundException('lançamento não encontrado');
  }
}
