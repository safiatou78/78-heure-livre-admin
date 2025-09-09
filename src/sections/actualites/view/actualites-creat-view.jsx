'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ActualitesNewEditForm } from '../actualites-new-edit-form';

// ----------------------------------------------------------------------

export function ActualitesCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Actualites', href: paths.dashboard.actualites.root },
          { name: "Publication d'une actualité" },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <ActualitesNewEditForm />
    </DashboardContent>
  );
}
