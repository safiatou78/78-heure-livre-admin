import { CONFIG } from 'src/config-global';

import { ReunionEditView } from 'src/sections/reunions/view';

// ----------------------------------------------------------------------

export const metadata = { title: `Modifier une reunion | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <ReunionEditView />;
}
