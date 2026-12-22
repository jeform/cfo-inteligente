-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "EntryType" AS ENUM ('INCOME', 'EXPENSE');

-- CreateEnum
CREATE TYPE "EntryClassification" AS ENUM ('FIXED', 'VARIABLE');

-- CreateTable
CREATE TABLE "financial_entries" (
    "id" UUID NOT NULL,
    "type" "EntryType" NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "date" DATE NOT NULL,
    "category" TEXT NOT NULL,
    "classification" "EntryClassification" NOT NULL,
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "financial_entries_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "financial_entries_date_idx" ON "financial_entries"("date");

-- CreateIndex
CREATE INDEX "financial_entries_type_date_idx" ON "financial_entries"("type", "date");

-- CreateIndex
CREATE INDEX "financial_entries_classification_date_idx" ON "financial_entries"("classification", "date");

