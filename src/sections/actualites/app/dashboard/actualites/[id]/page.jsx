import { CONFIG } from 'src/config-global';

import { ReunionDetailsView } from 'src/sections/reunions/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Details de la reunion| Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ReunionDetailsView />;
}
