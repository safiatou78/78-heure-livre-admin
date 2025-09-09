import { CONFIG } from 'src/config-global';

import { ReunionCreateView } from 'src/sections/reunions/view';

// ----------------------------------------------------------------------

export const metadata = { title: `planification d'une reunion | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ReunionCreateView />;
}
