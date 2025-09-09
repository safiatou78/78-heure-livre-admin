import { CONFIG } from 'src/config-global';

import { EvenementListView } from 'src/sections/evennements/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des evennements | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <EvenementListView />;
}
