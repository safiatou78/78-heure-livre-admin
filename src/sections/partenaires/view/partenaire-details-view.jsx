'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { PartenaireDetails } from '../partenaire-details';

// ----------------------------------------------------------------------

export function InvoiceDetailsView({ partenaire }) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Partenaires', href: paths.dashboard.partenaires.root },
          { name: partenaire?.id },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <PartenaireDetails partenaire={partenaire} />
    </DashboardContent>
  );
}
