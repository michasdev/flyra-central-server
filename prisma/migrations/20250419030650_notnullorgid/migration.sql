/*
  Warnings:

  - Made the column `organizationId` on table `users` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "users" ALTER COLUMN "organizationId" SET NOT NULL;
