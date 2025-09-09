import { CONFIG } from 'src/config-global';

import { PartenaireCreateView } from 'src/sections/partenaires/view/partenaire-create-view';

// ----------------------------------------------------------------------

export const metadata = { title: `Ajout d'un nouveau partenaire | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <PartenaireCreateView />;
}
