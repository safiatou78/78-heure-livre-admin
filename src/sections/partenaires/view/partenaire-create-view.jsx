'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PartenairesNewEditForm } from '../partenaire-new-edit-form';

// ----------------------------------------------------------------------

export function PartenaireCreateView() {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Ajouter un nouveau partenaire"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Partenaires', href: paths.dashboard.partenaires.root },
          { name: 'Nouveau Partenaire' },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <PartenairesNewEditForm />
    </DashboardContent>
  );
}
