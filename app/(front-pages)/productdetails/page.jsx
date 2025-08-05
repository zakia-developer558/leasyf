import React, { Suspense } from 'react';
import ProductDetailsClient from "@/components/ProductDetailsClient";

export default function ProductDetailsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Ładowanie szczegółów...</div>}>
      <ProductDetailsClient />
    </Suspense>
  );
}
