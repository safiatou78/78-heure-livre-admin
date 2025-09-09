'use client';

import { DashboardContent } from 'src/layouts/dashboard';

import { LivreDetailsSkeleton } from 'src/sections/livre/livre-skeleton';

// ----------------------------------------------------------------------

export default function Loading() {
  return (
    <DashboardContent sx={{ pt: 5 }}>
      <LivreDetailsSkeleton />
    </DashboardContent>
  );
}
