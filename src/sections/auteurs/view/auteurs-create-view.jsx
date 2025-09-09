'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { AuteursNewEditForm } from '../auteur-new-edit-form';

// ----------------------------------------------------------------------

export function AuteursCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Auteurs', href: paths.dashboard.auteurs.root },
          { name: 'Nouveau auteur' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <AuteursNewEditForm />
    </DashboardContent>
  );
}
