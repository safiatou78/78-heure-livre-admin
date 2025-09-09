import { CONFIG } from 'src/config-global';

import { OverviewBookingView } from 'src/sections/statiqueSite/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Statistique des sites | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <OverviewBookingView />;
}