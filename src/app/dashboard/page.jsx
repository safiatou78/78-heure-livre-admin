import { CONFIG } from 'src/config-global';

import { DashboardView } from 'src/sections/dashboard/statistique/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <DashboardView/>;
}
