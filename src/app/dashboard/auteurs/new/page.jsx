import { CONFIG } from 'src/config-global';

import { ActualitesCreateView } from 'src/sections/actualites/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Publication d'une actualité | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ActualitesCreateView />;
}
