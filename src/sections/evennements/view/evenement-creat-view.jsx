'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { EvenementNewEditForm } from '../evenement-new-edit-form';

// ----------------------------------------------------------------------

export function EvenementCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
    
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Evenements', href: paths.dashboard.evennements.root },
          { name: 'Publication d\'un evenement' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <EvenementNewEditForm />
    </DashboardContent>
  );
}
