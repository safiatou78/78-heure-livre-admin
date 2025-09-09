import { CONFIG } from 'src/config-global';

import { EvenementEditView } from 'src/sections/evennements/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Modifier un evenement | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <EvenementEditView />;
}
