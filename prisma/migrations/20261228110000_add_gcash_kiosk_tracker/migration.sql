-- CreateTable
CREATE TABLE "GcashAccount" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "mobileNumber" TEXT NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GcashAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GcashCashIn" (
    "id" TEXT NOT NULL,
    "accountId" TEXT NOT NULL,
    "cashInDate" DATE NOT NULL,
    "amount" DECIMAL(12,2) NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GcashCashIn_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GcashAccount_userId_mobileNumber_key" ON "GcashAccount"("userId", "mobileNumber");

-- CreateIndex
CREATE INDEX "GcashCashIn_accountId_cashInDate_idx" ON "GcashCashIn"("accountId", "cashInDate");

-- AddForeignKey
ALTER TABLE "GcashAccount" ADD CONSTRAINT "GcashAccount_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GcashCashIn" ADD CONSTRAINT "GcashCashIn_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "GcashAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
