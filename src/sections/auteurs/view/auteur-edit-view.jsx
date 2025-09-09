'use client';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { AuteursNewEditForm } from '../auteur-new-edit-form';

// ----------------------------------------------------------------------

export function AuteurEditView({ user: currentUser }) {
  return (
    <DashboardContent>
      <CustomBreadcrumbs
        
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'auteur', href: paths.dashboard.auteurs.root },
          { name: currentUser?.name },
        ]}
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      <AuteursNewEditForm currentUser={currentUser} />
    </DashboardContent>
  );
}
