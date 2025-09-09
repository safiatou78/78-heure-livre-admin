import { CONFIG } from 'src/config-global';

import { ActualiteListView } from 'src/sections/actualites/view/actualites-list-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des reunions | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ActualiteListView />;
}
