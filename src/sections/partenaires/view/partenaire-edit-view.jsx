'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PartenairesNewEditForm } from '../partenaire-new-edit-form';

// ----------------------------------------------------------------------

export function PartenaireEditView({ partenaire }) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Partenaires', href: paths.dashboard.partenaires.root },
          { name: partenaire?.partenaireId },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <PartenairesNewEditForm partenaire={partenaire} />
    </DashboardContent>
  );
}
