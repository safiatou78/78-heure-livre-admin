import { CONFIG } from 'src/config-global';

import { ActualitesDetailsView } from 'src/sections/actualites/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Details de l'actualite| Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ActualitesDetailsView />;
}
