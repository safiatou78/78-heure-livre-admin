import { CONFIG } from 'src/config-global';

import { AuteursCreateView } from 'src/sections/auteurs/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Ajout d'un nouveau auteur | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <AuteursCreateView />;
}
