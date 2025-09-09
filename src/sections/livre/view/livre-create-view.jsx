'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { LivreNewEditForm } from '../livre-new-edit-form';

// ----------------------------------------------------------------------

export function LivreCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ajouter un nouveau livre"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Livre', href: paths.dashboard.livre.root },
          { name: 'Nouveau Livre' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <LivreNewEditForm />
    </DashboardContent>
  );
}
