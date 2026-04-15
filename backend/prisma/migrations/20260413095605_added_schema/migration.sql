-- CreateTable
CREATE TABLE "category" (
    "CategoryId" SERIAL NOT NULL,
    "CategoryName" TEXT NOT NULL,

    CONSTRAINT "category_pkey" PRIMARY KEY ("CategoryId")
);

-- CreateTable
CREATE TABLE "products" (
    "ProductId" SERIAL NOT NULL,
    "ProductName" TEXT NOT NULL,
    "CategoryId" INTEGER NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("ProductId")
);

-- AddForeignKey
ALTER TABLE "products" ADD CONSTRAINT "products_CategoryId_fkey" FOREIGN KEY ("CategoryId") REFERENCES "category"("CategoryId") ON DELETE CASCADE ON UPDATE CASCADE;
