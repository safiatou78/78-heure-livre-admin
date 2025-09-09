import { CONFIG } from 'src/config-global';

import { PartenaireListView } from 'src/sections/partenaires/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des partenaires | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <PartenaireListView />;
}