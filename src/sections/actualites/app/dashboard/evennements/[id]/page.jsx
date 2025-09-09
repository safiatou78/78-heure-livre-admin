import { CONFIG } from 'src/config-global';

import { EvenementDetailsView } from 'src/sections/evennements/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des evennements | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <EvenementDetailsView />;
}
