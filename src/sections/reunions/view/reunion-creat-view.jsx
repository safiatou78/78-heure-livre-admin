'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ReunionNewEditForm } from '../reunion-new-edit-form';

// ----------------------------------------------------------------------

export function ReunionCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Reunion', href: paths.dashboard.reunions.root },
          { name: "Publication d'une reunion" },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <ReunionNewEditForm />
    </DashboardContent>
  );
}
