import { CONFIG } from 'src/config-global';

import { LivreCreateView } from 'src/sections/livre/view/livre-create-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Ajout d'un nouveau livre | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <LivreCreateView />;
}
