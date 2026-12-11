/*
  Warnings:

  - You are about to drop the column `imgae` on the `User` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "Permission" ADD VALUE 'ALL';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "imgae",
ADD COLUMN     "image" TEXT NOT NULL DEFAULT '/images/default_user.png',
ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'ACTIVE';
