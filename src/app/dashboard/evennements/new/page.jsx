import { CONFIG } from 'src/config-global';

import { EvenementCreateView } from 'src/sections/evennements/view';

// ----------------------------------------------------------------------

export const metadata = { title: `publication d'un evenement | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <EvenementCreateView />;
}
