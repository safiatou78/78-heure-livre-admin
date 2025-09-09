import { CONFIG } from 'src/config-global';

import { LivreListView } from 'src/sections/livre/view/livre-list-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Liste des livres | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <LivreListView />;
}
