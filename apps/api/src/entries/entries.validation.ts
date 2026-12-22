import { BadRequestException } from '@nestjs/common';
import { EntryClassification, EntryType } from '@prisma/client';

export interface EntryInput {
  type: EntryType;
  amount: number;
  date: Date;
  category: string;
  classification: EntryClassification;
  description: string | null;
}

export interface EntryFilters {
  month?: string;
  type?: EntryType;
  classification?: EntryClassification;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseEnum<T extends string>(
  value: unknown,
  allowed: readonly T[],
  field: string,
): T {
  if (typeof value !== 'string' || !allowed.includes(value as T)) {
    throw new BadRequestException(
      `${field} deve ser um de: ${allowed.join(', ')}`,
    );
  }
  return value as T;
}

function parseAmount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new BadRequestException('amount deve ser um número maior que zero');
  }
  if (Math.round(value * 100) !== value * 100) {
    throw new BadRequestException('amount deve ter no máximo 2 casas decimais');
  }
  if (value > 9_999_999_999.99) {
    throw new BadRequestException('amount excede o limite de Decimal(12,2)');
  }
  return value;
}

function parseDate(value: unknown): Date {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new BadRequestException('date deve estar no formato YYYY-MM-DD');
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    throw new BadRequestException('date deve ser uma data válida');
  }
  return date;
}

function parseCategory(value: unknown): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new BadRequestException('category é obrigatória');
  }
  const category = value.trim();
  if (category.length > 80) {
    throw new BadRequestException('category deve ter no máximo 80 caracteres');
  }
  return category;
}

function parseDescription(value: unknown): string | null {
  if (value === undefined || value === null || value === '') return null;
  if (typeof value !== 'string') {
    throw new BadRequestException('description deve ser texto');
  }
  const description = value.trim();
  if (description.length > 500) {
    throw new BadRequestException(
      'description deve ter no máximo 500 caracteres',
    );
  }
  return description || null;
}

export function parseEntryInput(body: unknown): EntryInput {
  if (!isRecord(body)) {
    throw new BadRequestException('corpo da requisição deve ser um objeto');
  }
  return {
    type: parseEnum(body.type, Object.values(EntryType), 'type'),
    amount: parseAmount(body.amount),
    date: parseDate(body.date),
    category: parseCategory(body.category),
    classification: parseEnum(
      body.classification,
      Object.values(EntryClassification),
      'classification',
    ),
    description: parseDescription(body.description),
  };
}

export function parseEntryFilters(query: Record<string, unknown>): EntryFilters {
  const filters: EntryFilters = {};
  if (query.month !== undefined) {
    if (
      typeof query.month !== 'string' ||
      !/^\d{4}-(0[1-9]|1[0-2])$/.test(query.month)
    ) {
      throw new BadRequestException('month deve estar no formato YYYY-MM');
    }
    filters.month = query.month;
  }
  if (query.type !== undefined) {
    filters.type = parseEnum(query.type, Object.values(EntryType), 'type');
  }
  if (query.classification !== undefined) {
    filters.classification = parseEnum(
      query.classification,
      Object.values(EntryClassification),
      'classification',
    );
  }
  return filters;
}

export function monthRange(month: string): { gte: Date; lt: Date } {
  const [year, monthNumber] = month.split('-').map(Number);
  return {
    gte: new Date(Date.UTC(year, monthNumber - 1, 1)),
    lt: new Date(Date.UTC(year, monthNumber, 1)),
  };
}
