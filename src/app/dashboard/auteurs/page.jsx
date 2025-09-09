import { CONFIG } from 'src/config-global';

import { AuteurListView } from 'src/sections/auteurs/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des auteurs | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <AuteurListView />;
}
