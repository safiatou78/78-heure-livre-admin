import { CONFIG } from 'src/config-global';

import { ReunionListView } from 'src/sections/reunions/view/reunion-list-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des reunions | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ReunionListView />;
}
