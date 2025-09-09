'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { ReunionNewEditForm } from '../reunion-new-edit-form';

// ----------------------------------------------------------------------

export function ReunionEditView({ reunion }) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Reunions', href: paths.dashboard.reunions.root },
          { name: reunion?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <ReunionNewEditForm currentProduct={reunion} />
    </DashboardContent>
  );
}
